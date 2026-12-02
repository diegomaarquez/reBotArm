import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

document.querySelectorAll(".stl-catalog__item > a[download]").forEach((downloadLink) => {
  const modelName = downloadLink.closest(".stl-catalog__item")?.querySelector("strong")?.textContent || "pieza STL";
  const viewer = document.createElement("section");
  viewer.className = "pcb-stl-viewer stl-catalog__viewer";
  viewer.dataset.stlViewer = "";
  viewer.dataset.modelUrl = downloadLink.href;
  viewer.setAttribute("aria-label", `Visor 3D de ${modelName}`);

  const viewport = document.createElement("div");
  viewport.className = "pcb-stl-viewer__viewport";
  const canvas = document.createElement("canvas");
  canvas.className = "pcb-stl-viewer__canvas";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `Vista 3D de ${modelName}`);

  const status = document.createElement("p");
  status.className = "pcb-stl-viewer__status";
  status.dataset.viewerStatus = "";
  status.setAttribute("aria-live", "polite");
  status.textContent = "Desplázate hasta la pieza para cargar el modelo 3D.";
  viewport.append(canvas, status);
  viewer.append(viewport);

  const controls = document.createElement("div");
  controls.className = "pcb-stl-viewer__controls";
  const reset = document.createElement("button");
  reset.type = "button";
  reset.dataset.viewerAction = "reset";
  reset.textContent = "Restablecer vista";
  controls.append(reset);
  viewer.append(controls);
  downloadLink.before(viewer);
});

const viewers = document.querySelectorAll("[data-stl-viewer]");

const disposeObjectResources = (object) => {
  object.traverse((child) => {
    child.geometry?.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.filter(Boolean).forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value?.isTexture) value.dispose();
      });
      material.dispose();
    });
  });
};

const initializeViewer = (viewer) => {
  let canvas = viewer.querySelector(".pcb-stl-viewer__canvas");
  const status = viewer.querySelector("[data-viewer-status]");
  const viewport = viewer.querySelector(".pcb-stl-viewer__viewport");
  const modelUrl = viewer.dataset.modelUrl || "";
  const isGlb = /\.(gltf|glb)$/i.test(modelUrl);
  let renderer;
  let controls;
  let resizeObserver;
  let animationFrame;
  let reducedMotion;
  let motionPreferenceChange;
  let defaultView;
  let activeScene;
  let loadId = 0;

  viewer.querySelectorAll("[data-viewer-action]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!controls) return;
      if (button.dataset.viewerAction === "reset") {
        defaultView?.();
      } else {
        controls.dollyIn(button.dataset.viewerAction === "zoom-in" ? 1.25 : 0.8);
        controls.update();
      }
    });
  });

  const disposeViewer = () => {
    loadId += 1;
    if (animationFrame) cancelAnimationFrame(animationFrame);
    resizeObserver?.disconnect();
    controls?.dispose();
    if (reducedMotion && motionPreferenceChange) {
      reducedMotion.removeEventListener("change", motionPreferenceChange);
    }
    if (renderer) {
      renderer.dispose();
      renderer.forceContextLoss();
      const replacementCanvas = canvas.cloneNode(false);
      canvas.replaceWith(replacementCanvas);
      canvas = replacementCanvas;
    }
    if (activeScene) disposeObjectResources(activeScene);
    renderer = undefined;
    controls = undefined;
    resizeObserver = undefined;
    animationFrame = undefined;
    reducedMotion = undefined;
    motionPreferenceChange = undefined;
    activeScene = undefined;
    defaultView = undefined;
    viewer.dataset.viewerState = "pending";
    status.hidden = false;
    status.textContent = "Desplázate hasta la pieza para cargar el modelo 3D.";
  };

  const createViewer = () => {
    if (renderer) return;
    status.hidden = false;
    status.textContent = "Cargando modelo 3D...";

    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    } catch {
      status.textContent = "Este navegador no pudo iniciar el visor 3D. Puedes descargar el archivo.";
      viewer.dataset.viewerState = "error";
      return;
    }

    const scene = new THREE.Scene();
    activeScene = scene;
    const currentLoadId = ++loadId;
    scene.background = new THREE.Color(0x1a2530);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 10000);
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    controls.autoRotate = !reducedMotion.matches;
    controls.autoRotateSpeed = 0.3;
    motionPreferenceChange = (event) => {
      controls.autoRotate = !event.matches;
    };
    reducedMotion.addEventListener("change", motionPreferenceChange);

    scene.add(new THREE.HemisphereLight(0xe6f1f8, 0x334655, 2.1));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x9dc9e8, 1.25);
    fillLight.position.set(-4, 1, -3);
    scene.add(fillLight);

    let modelRadius = 1;
    const modelCenter = new THREE.Vector3();

    defaultView = () => {
      camera.position.set(
        modelCenter.x + modelRadius * 2.8,
        modelCenter.y + modelRadius * 2.4,
        modelCenter.z + modelRadius * 2.8,
      );
      camera.near = modelRadius / 100;
      camera.far = modelRadius * 30;
      camera.updateProjectionMatrix();
      controls.target.copy(modelCenter);
      controls.minDistance = modelRadius * 0.65;
      controls.maxDistance = modelRadius * 8;
      controls.update();
    };

    const showModel = (object) => {
      if (currentLoadId !== loadId) {
        disposeObjectResources(object);
        return;
      }
      object.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = false;
          child.receiveShadow = false;
        }
      });

      scene.add(object);
      const box = new THREE.Box3().setFromObject(object);
      const size = box.getSize(new THREE.Vector3());
      box.getCenter(modelCenter);
      modelRadius = Math.max(size.x, size.y, size.z) * 0.6 || 1;
      defaultView();
      status.hidden = true;
      viewer.dataset.viewerState = "loaded";
    };

    const handleLoadError = () => {
      if (currentLoadId !== loadId) return;
      status.textContent = "No se pudo cargar el modelo 3D. Puedes descargar el archivo.";
      viewer.dataset.viewerState = "error";
    };

    if (isGlb) {
      new GLTFLoader().load(modelUrl, (gltf) => showModel(gltf.scene), undefined, handleLoadError);
    } else {
      new STLLoader().load(
        modelUrl,
        (geometry) => {
          geometry.computeVertexNormals();
          geometry.computeBoundingBox();
          const center = geometry.boundingBox.getCenter(new THREE.Vector3());
          geometry.translate(-center.x, -center.y, -center.z);
          geometry.computeBoundingSphere();
          modelRadius = geometry.boundingSphere.radius || 1;

          const material = new THREE.MeshStandardMaterial({
            color: 0x789cb8,
            metalness: 0.24,
            roughness: 0.46,
          });
          showModel(new THREE.Mesh(geometry, material));
        },
        undefined,
        handleLoadError,
      );
    }

    resizeObserver = new ResizeObserver(() => {
      const { width, height } = viewport.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    });
    resizeObserver.observe(viewport);

    const render = () => {
      controls.update();
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(render);
    };
    render();
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        createViewer();
      } else if (renderer) {
        disposeViewer();
      }
    }, { rootMargin: "100px" });
    observer.observe(viewer);
  } else {
    createViewer();
  }
};

viewers.forEach(initializeViewer);
