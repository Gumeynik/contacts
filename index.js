const nameInput = document.getElementById('input-name')
const vacancyInput = document.getElementById('input-vacancy')
const phoneInput = document.getElementById('input-phone')
const addBtn = document.getElementById('addBtn')
const searchBtn = document.getElementById('searchBtn')
const clearBtn = document.getElementById('clearBtn')
const deleteBtn = document.getElementById('deleteBtn')
const errorBlock = document.querySelector('.same-contact-error')
const popupBtn = document.getElementById('searchBtn')
const closeBtn = document.querySelector('.search-popup-block__close-btn')
const searchInp = document.querySelector('.search-popup-block__inp')
const showBtn = document.querySelector('.search-popup-block__show-btn')
const foundContacts = document.querySelector('.search-popup-block__contacts')
const editName = document.getElementById('edit-name')
const editVacancy = document.getElementById('edit-vacancy')
const editPhone = document.getElementById('edit-phone')
const editContactBtn = document.querySelector('.edit-popup__btn')
const editContactCloseBtn = document.querySelector('.edit-popup__close-btn')
const el = {
  editPopup: document.querySelector('.edit-popup'),
  searchPopup: document.querySelector('.search-popup-block'),
  overlay: document.querySelector('.overlay'),
}
window.addEventListener('DOMContentLoaded', () => {
  loadContacts()
})



function addContact(name, vacancy, phone) {
  validString(name, nameInput)
  validString(vacancy, vacancyInput)
  
  if (!validNumber(phone, phoneInput)) {
    return
  }

  const contacts = document.getElementsByClassName('new-contact')
  for (const contact of contacts) {
    const currentContact = contact.querySelectorAll('p, .fc-vacancy')
    if (
      currentContact[0].id === name &&
      currentContact[1].id === vacancy &&
      currentContact[2].id === phone
    ) {
      errorBlock.classList.remove('hidden')
      setTimeout(() => {
        errorBlock.classList.add('hidden')
      }, 2500)
      return
    }
  }

  const letter = name[0].toUpperCase()
  document.getElementById(letter).after(createContact(name, vacancy, phone))

  const block = document.getElementById(letter)
  const counterElem = block.getElementsByClassName('counter')[0]

  if (!counterElem) {
    block.insertAdjacentHTML('beforeend', `<p class="counter">1</p>`)
  } else {
    counterElem.textContent = Number(counterElem.textContent) + 1
  }

  saveContacts()
}


addBtn.addEventListener('click', () => {
  addContact(nameInput.value, vacancyInput.value, phoneInput.value)
})

function removeContact(contactDiv) {
  const letter = contactDiv.querySelector('.fc-name').id[0].toUpperCase()
  const block = document.getElementById(letter)
  const counterElem = block.getElementsByClassName('counter')[0]
  let currentCount = Number(counterElem.textContent)
  currentCount--
  if (currentCount === 0) {
    counterElem.remove()
  } else {
    counterElem.textContent = currentCount
  }
  contactDiv.remove()
  saveContacts()
}


document.addEventListener('click', function (event) {
  const btn = event.target.closest('.deleteBtn')
  if (!btn) {
    return
  }
  removeContact(btn.closest('.new-contact'))
})

document.addEventListener('click', function (event) {
  const btn = event.target.closest('.editBtn')
  if (!btn) return

  el.editPopup.classList.remove('js-none')
  el.overlay.style.zIndex = 1

  const selectedContact = btn.closest('.found-contact') || btn.closest('.new-contact')
  const selectedName = selectedContact.querySelector('.fc-name').id
  const selectedVacancy = selectedContact.querySelector('.fc-vacancy').id
  const selectedPhone = selectedContact.querySelector('.fc-phone').id

  editName.value = selectedName
  editVacancy.value = selectedVacancy
  editPhone.value = selectedPhone

  const onEdit = () => {
    const contacts = document.getElementsByClassName('new-contact')
    for (const contactDiv of contacts) {
      const contact = contactDiv.querySelectorAll('p, .fc-vacancy')
      if (selectedName === contact[0].id &&
          selectedVacancy === contact[1].id &&
          selectedPhone === contact[2].id) {

        removeContact(contactDiv)
        addContact(editName.value, editVacancy.value, editPhone.value)
        searchPopupContacts()
        editContactBtn.removeEventListener('click', onEdit)
        el.editPopup.classList.add('js-none')
        el.overlay.style.zIndex = 0
        return
      }
    }
  }

  editContactBtn.addEventListener('click', onEdit)
})

document.addEventListener('click', function (event) {
  const btn = event.target.closest('.deleteBtn-popup')
  if (!btn) return

  const selectedContact = btn.closest('.found-contact')
  const selectedName = selectedContact.querySelector('.fc-name').id
  const selectedVacancy = selectedContact.querySelector('.fc-vacancy').id
  const selectedPhone = selectedContact.querySelector('.fc-phone').id

  const contacts = document.getElementsByClassName('new-contact')

  for (const contactDiv of contacts) {
    const nameField = contactDiv.querySelector('.fc-name')
    const vacancyField = contactDiv.querySelector('.fc-vacancy')
    const phoneField = contactDiv.querySelector('.fc-phone')

    if (
      nameField.id === selectedName &&
      vacancyField.id === selectedVacancy &&
      phoneField.id === selectedPhone
    ) {
      removeContact(contactDiv) 
      searchPopupContacts()
      return
    }
  }
})





showBtn.addEventListener('click', () => {
  const contacts = getAllContacts()
  renderFoundContacts(contacts)
})

function searchPopupContacts() {
  if (searchInp.value.trim() === '') {
    foundContacts.innerHTML = ''
    return
  }
  const contacts = getAllContacts()
  const filtred = contacts.filter(contact => contact.name.toLowerCase().startsWith(searchInp.value.trim()))
  renderFoundContacts(filtred)
}

function renderFoundContacts(contacts) {
  foundContacts.innerHTML = ''

  for (const contact of contacts) {
    foundContacts.insertAdjacentHTML(
      'afterbegin',
      createFoundContact(contact.name, contact.vacancy, contact.phone)
    )
  }
}


function getAllContacts() {
  const contacts = document.getElementsByClassName('new-contact')
  const result = []

  for (const contact of contacts) {
    const nameElem = contact.querySelector('.fc-name')
    const vacancyElem = contact.querySelector('.fc-vacancy')
    const phoneElem = contact.querySelector('.fc-phone')

    result.push({
      name: nameElem?.id || '',
      vacancy: vacancyElem?.id || '',
      phone: phoneElem?.id || '',
    })
  }

  return result
}



searchInp.addEventListener('input', () => {
  searchPopupContacts()
})

editContactCloseBtn.addEventListener('click', () => {
  el.editPopup.classList.add('js-none')
  el.overlay.style.zIndex = 0

})
closeBtn.addEventListener('click', () => {
  el.searchPopup.classList.add('js-none')
  el.overlay.classList.remove('js-overlay')

})

searchBtn.addEventListener('click', () => {
  el.searchPopup.classList.remove('js-none')
  el.overlay.classList.add('js-overlay')
})

function createContact(name, vacancy, phone) {
  const div = document.createElement('div')
  div.className = 'new-contact'

  div.innerHTML = `
    <p class="fc-name" id="${name}">Name: ${name}</p>

    <div class="fc-vacancy" id="${vacancy}">
      <span>Vacancy: ${vacancy}</span>
      <div class="btns">
        <button class="deleteBtn"><i class="fa-solid fa-xmark"></i></button>
      </div>
    </div>

    <p class="fc-phone" id="${phone}">Phone: ${phone}</p>
  `
  return div
}

function createFoundContact(name, vacancy, phone) {
  return `
      <div class="found-contact">
        <p class="fc-name" id="${name}">Name: ${name}</p>
        <div class="fc-vacancy" id="${vacancy}">
          <span>Vacancy: ${vacancy}</span>
          <div class="btns">
            <button class="editBtn"><i class="fa-solid fa-pencil fa-xs"></i></button>
            <button class="deleteBtn-popup"><i class="fa-solid fa-xmark fa-xs"></i></button>
          </div>
        </div>
        <p class="fc-phone" id="${phone}">Phone: ${phone}</p>
      </div>
    `
}


function validString (value, elem) {
  if (value === '') {
    elem.classList.add('input-error')
    elem.placeholder = 'Empty input'
  } else if (value.length < 3 ) {
    elem.value = ''
    elem.classList.add('input-error')
    elem.placeholder = 'Can`t be shorter tnan 3 symbols'
  }
  setTimeout(() => {
    elem.classList.remove('input-error')
  }, 3000)
}

function validNumber(value, elem) {
  if (!value) {
    elem.classList.add('input-error')
    elem.placeholder = 'Empty input'
    setTimeout(() => elem.classList.remove('input-error'), 3000)
    return false
  } else if (value[0] !== '+') {
    elem.value = ''
    elem.classList.add('input-error')
    elem.placeholder = 'Incorrect format'
    setTimeout(() => elem.classList.remove('input-error'), 3000)
    return false
  } else if (value.length < 5) {
    elem.value = ''
    elem.classList.add('input-error')
    elem.placeholder = 'Too short'
    setTimeout(() => elem.classList.remove('input-error'), 3000)
    return false
  }
  return true
}


function saveContacts() {
  const contacts = getAllContacts()
  localStorage.setItem('contacts', JSON.stringify(contacts))
}
function loadContacts () {
  const loaded = localStorage.getItem('contacts')
  const loadedContacts = JSON.parse(loaded)
  for (const contact of loadedContacts) {
    addContact(contact.name, contact.vacancy, contact.phone)
  }
  console.log(JSON.parse(loaded))
}