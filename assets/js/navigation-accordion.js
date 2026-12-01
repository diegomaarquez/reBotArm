(() => {
  const siteNav = document.querySelector('.site-nav');
  const rootList = siteNav?.querySelector(':scope > .nav-list');
  if (!siteNav || !rootList) return;

  const closeSiblingMenus = (menu) => {
    for (const sibling of rootList.querySelectorAll(':scope > .nav-list-item')) {
      if (sibling === menu) continue;

      sibling.classList.remove('active');
      sibling.querySelector(':scope > .nav-list-expander')?.setAttribute('aria-expanded', 'false');
    }
  };

  const normalizeActiveMenu = () => {
    const activeMenu = rootList.querySelector(':scope > .nav-list-item.active');
    if (!activeMenu) return;

    closeSiblingMenus(activeMenu);
    activeMenu.querySelector(':scope > .nav-list-expander')?.setAttribute('aria-expanded', 'true');
  };

  siteNav.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const expander = event.target.closest('.nav-list-expander');
    const menu = expander?.closest('.nav-list-item');
    if (!expander || !menu || menu.parentElement !== rootList || menu.classList.contains('active')) return;

    closeSiblingMenus(menu);
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', normalizeActiveMenu, { once: true });
  } else {
    normalizeActiveMenu();
  }
})();
