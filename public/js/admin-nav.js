// Navegación del panel admin v2 (sidebar + sub-pestañas).
// No toca la lógica de datos de admin.js: solo decide qué bloque se ve.
(function () {
  function activatePanel(targetId) {
    document.querySelectorAll('.nav-item[data-panel-target]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.panelTarget === targetId);
    });
    document.querySelectorAll('.admin-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === targetId);
    });
    const content = document.querySelector('.admin-content');
    if (content) content.scrollTop = 0;
  }

  function activateSubtab(group, targetId) {
    const tabBar = document.querySelector(`.subtabs[data-subtab-group="${group}"]`);
    if (tabBar) {
      tabBar.querySelectorAll('.subtab-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.subtabTarget === targetId);
      });
      // Los .subpanel de este grupo son los hermanos del propio .subtabs.
      let sibling = tabBar.nextElementSibling;
      while (sibling && sibling.classList.contains('subpanel')) {
        sibling.classList.toggle('is-active', sibling.dataset.subtabId === targetId);
        sibling = sibling.nextElementSibling;
      }
    }
  }

  document.querySelectorAll('.nav-item[data-panel-target]').forEach((btn) => {
    btn.addEventListener('click', () => activatePanel(btn.dataset.panelTarget));
  });

  document.querySelectorAll('.subtabs[data-subtab-group]').forEach((group) => {
    const groupName = group.dataset.subtabGroup;
    group.querySelectorAll('.subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => activateSubtab(groupName, btn.dataset.subtabTarget));
    });
  });

  // Cerrar cualquier modal (producto, banner, promoción) con click en el
  // fondo o tecla Escape — cada uno ya tiene su propio botón "Cancelar"
  // dentro del formulario, así que reusamos ese mismo click.
  document.querySelectorAll('.product-modal').forEach((modal) => {
    const cancelBtn = modal.querySelector('form .secondary[id$="Cancel"]');
    modal.querySelector('.product-modal__backdrop')?.addEventListener('click', () => cancelBtn?.click());
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openModal = document.querySelector('.product-modal.is-open');
    if (!openModal) return;
    openModal.querySelector('form .secondary[id$="Cancel"]')?.click();
  });

  // Al iniciar sesión siempre mostramos Servicio técnico primero: es la
  // única sección visible para Recepción y Técnico, y la más usada a diario.
  const observer = new MutationObserver(() => {
    const adminContent = document.getElementById('adminContent');
    if (adminContent && !adminContent.hidden) {
      activatePanel('panel-service');
    }
  });
  const adminContent = document.getElementById('adminContent');
  if (adminContent) observer.observe(adminContent, { attributes: true, attributeFilter: ['hidden'] });
})();
