// SweetAlert est chargé seulement au premier affichage d'une fenêtre
const loadSwal = async () => (await import('sweetalert2')).default;

const buttonClasses = { confirmButton: 'swal-btn', cancelButton: 'swal-btn swal-btn--cancel' };

export async function confirmDelete(title = 'Supprimer cette pollution ?'): Promise<boolean> {
  const Swal = await loadSwal();
  const result = await Swal.fire({
    title,
    text: 'Cette action est définitive.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: '<i class="fa-regular fa-trash-can"></i> Oui, supprimer',
    cancelButtonText: 'Annuler',
    reverseButtons: true, 
    buttonsStyling: false,
    customClass: { ...buttonClasses, confirmButton: 'swal-btn swal-btn--danger' }
  });
  return result.isConfirmed;
}

export async function showError(message: string): Promise<void> {
  const Swal = await loadSwal();
  await Swal.fire({
    title: 'Erreur',
    text: message,
    icon: 'error',
    buttonsStyling: false,
    customClass: buttonClasses
  });
}

export async function confirmLeave(): Promise<boolean> {
  const Swal = await loadSwal();
  const result = await Swal.fire({
    title: 'Quitter sans enregistrer ?',
    text: 'Les modifications en cours seront perdues.',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Quitter la page',
    cancelButtonText: 'Rester',
    reverseButtons: true,
    buttonsStyling: false,
    customClass: buttonClasses
  });
  return result.isConfirmed;
}

export async function confirmClearFavorites(): Promise<boolean> {
  const Swal = await loadSwal();
  const result = await Swal.fire({
    title: 'Vider tous vos favoris ?',
    text: 'Les signalements eux-mêmes ne seront pas supprimés.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, tout vider',
    cancelButtonText: 'Annuler',
    reverseButtons: true,
    buttonsStyling: false,
    customClass: { ...buttonClasses, confirmButton: 'swal-btn swal-btn--danger' }
  });
  return result.isConfirmed;
}

export async function showToast(message: string, icon: 'success' | 'info' = 'success'): Promise<void> {
  const Swal = await loadSwal();
  void Swal.fire({
    toast: true,
    position: 'bottom-end',
    icon,
    title: message,
    showConfirmButton: false,
    timer: 2200,
    timerProgressBar: true
  });
}
