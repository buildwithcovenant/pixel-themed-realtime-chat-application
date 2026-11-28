const createGroupBtn = document.getElementById('create-group-btn');
const modalOverlay = document.getElementById('modal-overlay');
const createGroupModal = document.getElementById('create-group-modal');
const closeCreateGroupModalBtn = document.getElementById('close-create-group-modal-btn')

createGroupBtn.addEventListener('click', () => {
    modalOverlay.classList.add('active')
    createGroupModal.style.display = 'block'
});

closeCreateGroupModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active')
    createGroupModal.style.display = 'none'
})