// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"

document.addEventListener('turbo:load', () => {
  // Your code to run since DOM is loaded and ready
  const country = document.getElementById('user_country_id')
  const state = document.getElementById('user_state_id')
  const city = document.getElementById('user_city_id')

  country.addEventListener('change', (e) => {
    state.innerHTML = '<option>--Select State--</option>'
    fetch('/states/states_by_country?country_id=' + e.target.value)
    .then(res => res.json())
    .then(data => {
      data.forEach((stateData) => {
        const option = document.createElement('option')
        option.value = stateData.id
        option.text = stateData.name
        state.appendChild(option)
      })
    })
  })

  state.addEventListener('change', (e) => {
    city.innerHTML = '<option>---Select city---<option>'
    fetch('/cities/cities_by_state?state_id=' + e.target.value)
    .then(res => res.json())
    .then(data => {
      data.forEach((cityData) => {
        const option = document.createElement('option')
        option.value = cityData.id
        option.text = cityData.name
        city.appendChild(option)
      })
    })
  })
  const userForm = document.getElementById('user_form')
  const firstName = document.getElementById('user_first_name')
  const lastName = document.getElementById('user_last_name')
  const age = document.getElementById('user_age')
  const mobile = document.getElementById('user_mobile_number')
  const firsrtNameError = document.getElementById('first_name_error')
  const lastNameError = document.getElementById('last_name_error')
  const ageError = document.getElementById('age_error')
  const mobileError = document.getElementById('mobile_number_error')
  userForm.addEventListener('submit', (e) => {
    let valid = true
    if(firstName.value.trim() === '') {
      firsrtNameError.innerText = 'First name cannot be blank'
      valid = false
    }
    if(lastName.value.trim() === '') {
      lastNameError.innerText = 'Last name cannot be blank'
      valid = false
    }
    if(age.value.trim() === '' || isNaN(age.value) || age.value < 0 || age.value > 110) {
      ageError.innerText = 'Age must be a number between 0 and 110'
      valid = false
    }
    const mobilePattern = /^\d{10}$/
    if(!mobilePattern.test(mobile.value.trim())) {
      mobileError.innerText = 'Mobile number must be exactly 10 digits'
      valid = false
    }
    if(!valid) {
      e.preventDefault()
    }
  })

})