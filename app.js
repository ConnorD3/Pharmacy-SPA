function changeContent(page, moveFocus = true) {
	const pageTitles = { home: 'Home', appointment: 'Appointment', signup: 'Sign-up' };
	if (!Object.prototype.hasOwnProperty.call(pageTitles, page)) page = 'home';
	var contentDiv = document.getElementById('content');
	switch (page) {
		case 'appointment':
		  contentDiv.innerHTML = `
		    <h2>Need an appointment? Book here!</h2>
		    <section aria-labelledby="notice-time">
		      <h3 id="notice-time">Notice</h3>
		      <p>Appointment can be booked between the hours of 10 AM and 4 PM.</p>
		    </section>
		    <p>Please enter the date of your appointment.</p>
		    <form id="date-form" novalidate>
		      <label for="app-month">Select a month:</label>
		      <select id="app-month" required>
		        <option value="">-- Select a month --</option>
		        <option value="1">January</option>
		        <option value="2">February</option>
		        <option value="3">March</option>
		        <option value="4">April</option>
		        <option value="5">May</option>
		        <option value="6">June</option>
		        <option value="7">July</option>
		        <option value="8">August</option>
		        <option value="9">September</option>
		        <option value="10">October</option>
		        <option value="11">November</option>
		        <option value="12">December</option>
		      </select>
		      <span id="month-error" aria-live="polite"></span>
		
		      <label for="app-day">Select a day:</label>
		      <select id="app-day" required>
		        <option value="">-- Select a day --</option>
		        <option value="1">1</option>
		        <option value="2">2</option>
		        <option value="3">3</option>
		        <option value="4">4</option>
		        <option value="5">5</option>
		        <option value="6">6</option>
		        <option value="7">7</option>
		        <option value="8">8</option>
		        <option value="9">9</option>
		        <option value="10">10</option>
		        <option value="11">11</option>
		        <option value="12">12</option>
		        <option value="13">13</option>
		        <option value="14">14</option>
		        <option value="15">15</option>
		        <option value="16">16</option>
		        <option value="17">17</option>
		        <option value="18">18</option>
		        <option value="19">19</option>
		        <option value="20">20</option>
		        <option value="21">21</option>
		        <option value="22">22</option>
		        <option value="23">23</option>
		        <option value="24">24</option>
		        <option value="25">25</option>
		        <option value="26">26</option>
		        <option value="27">27</option>
		        <option value="28">28</option>
		        <option value="29">29</option>
		        <option value="30">30</option>
                <option value="31">31</option>
		      </select>
		      <span id="day-error" class="error-message" aria-live="polite"></span>
		
		      <label for="time-slot">Select a time:</label>
		      <select id="time-slot" required>
		        <option value="">-- Select a time --</option>
		        <option value="10:00 AM">10:00 AM</option>
		        <option value="10:30 AM">10:30 AM</option>
		        <option value="11:00 AM">11:00 AM</option>
		        <option value="11:30 AM">11:30 AM</option>
		        <option value="12:00 PM">12:00 PM</option>
		        <option value="12:30 PM">12:30 PM</option>
		        <option value="1:00 PM">1:00 PM</option>
		        <option value="1:30 PM">1:30 PM</option>
		        <option value="2:00 PM">2:00 PM</option>
		        <option value="2:30 PM">2:30 PM</option>
		        <option value="3:00 PM">3:00 PM</option>
		        <option value="3:30 PM">3:30 PM</option>
		        <option value="4:00 PM">4:00 PM</option>
		      </select>
		      <span id="time-error" class="error-message" aria-live="polite"></span>
		
		      <button type="submit" id="date-button">Submit</button>
			  <p id="appointment-success" role="status"></p>
		    </form>`;
		
		  document.getElementById('date-form').addEventListener('submit', function (event) {
		    event.preventDefault();
		
		    const monthSelect = document.getElementById('app-month');
		    const monthError = document.getElementById('month-error');
		    const daySelect = document.getElementById('app-day');
		    const dayError = document.getElementById('day-error');
		    const timeSelect = document.getElementById('time-slot');
		    const timeError = document.getElementById('time-error');
		
		    // Clear previous errors
		    monthError.textContent = '';
		    dayError.textContent = '';
		    timeError.textContent = '';
		
		    let firstInvalidField = null;
		
		    // Validate in top-to-bottom form order (checks value === "")
		    if (monthSelect.value === '') {
		      monthError.textContent = 'Please select a month.';
		      firstInvalidField = firstInvalidField || monthSelect;
		    }
		
		    if (daySelect.value === '') {
		      dayError.textContent = 'Please select a day.';
		      firstInvalidField = firstInvalidField || daySelect;
		    }
		
		    if (timeSelect.value === '') {
		      timeError.textContent = 'Please select a time slot.';
		      firstInvalidField = firstInvalidField || timeSelect;
		    }
		
		    if (firstInvalidField) {
		      firstInvalidField.focus();
		    } else {
		      this.reset();
		      document.getElementById('appointment-success').textContent =
  'Your appointment has been successfully booked.';
		    }
		  });
		  break;
		case 'signup':
			contentDiv.innerHTML = 
				`<h2>Sign-up</h2> 
				<p>
					Sign up here to take advantage of our news letters and prescription ordering service.
				</p>
				<span id="fname-error" aria-live="polite"></span>
				<span id="lname-error" aria-live="polite"></span>
				<span id="email-error" aria-live="polite"></span>
				<span id="card-error" aria-live="polite"></span>
				<form id="signup-form" novalidate>
				<label for="f-name">First name:</label> 
				<input type="text" id="f-name" placeholder="First Name" required>
				<label for="l-name">Last name:</label> 
				<input type="text" id="l-name" placeholder="Last Name" required>
				<label for="email">Email:</label>
				<span id="email-hint">Enter you email address</span>
				<input type="email" id="email" placeholder="Your Email" aria-describedby="email-hint" required>
				<label for="card-num">Health card number:</label> 
				<span id="card-hint">Enter 10 digit health card number</span>
				<input type="text" pattern="[0-9]{10}" id="card-num" placeholder="Health card number" aria-describedby="card-hint" required>
				<button type="submit" id="sign-up-button">Sign-up</button> 
				</form>
				<dialog id="submit-modal">
		            <h3>Sign-up Successful!</h3>
		            <p>Thank you for signing up for our newsletter and prescription service.</p>
		            <button type="button" id="close-modal">Close</button>
        		</dialog>`;
			const modal = document.getElementById('submit-modal');
		    const closeButton = document.getElementById('close-modal');
		
		    closeButton.addEventListener('click', function() {
		        modal.close();
		    });
			
			document.getElementById('signup-form').addEventListener('submit', function(event) {
			    event.preventDefault(); // Always stop default page reload first
			
			    const emailInput = document.getElementById('email');
			    const emailError = document.getElementById('email-error');
			    const cardInput = document.getElementById('card-num');
			    const cardError = document.getElementById('card-error');
				const fNameInput = document.getElementById('f-name');
				const fNameError = document.getElementById('fname-error');
				const lNameInput = document.getElementById('l-name');
				const lNameError = document.getElementById('lname-error');
			
			    emailError.textContent = '';
			    cardError.textContent = '';
				fNameError.textContent = '';
				lNameError.textContent = '';
			
			    let isValid = true;
				if (lNameInput.value.trim() === '') {
				  lNameError.textContent = 'Please enter your last name. ';
				  lNameInput.focus();
				  isValid = false;
				}
				
				if (fNameInput.value.trim() === '') {
				  fNameError.textContent = 'Please enter your first name.';
				  fNameInput.focus();
				  isValid = false;
				}
			
			    if (!cardInput.checkValidity()) {
			      cardError.textContent = 'Please enter a valid 10 digit health card number.';
			      cardInput.focus();
			      isValid = false;
			    }

			    if (!emailInput.checkValidity()) {
			      emailError.textContent = 'Please enter a valid email address.';
			      emailInput.focus();
			      isValid = false;
			    }
			
			    if (isValid) {
			      this.reset();
				  modal.showModal();
				  const closeButton = document.getElementById('close-modal');
				  closeButton.focus({ preventScroll: true });
			    }
			  });
			break;
		case 'home':
		default:
			contentDiv.innerHTML = `
				<h2>
					Welcome to CrissCross Pharmacy!
				</h2>
				<img src="ccpharm.png" alt="CrissCross Pharmacy logo">
				<p>
					Please explore our various services and offerings:
				</p>
				
			`;
			break;
		
	}

	// Keep the page title, navigation state and keyboard focus in sync.
	document.title = pageTitles[page] + ' | CrissCross Pharmacy';
	document.querySelectorAll('nav a[data-page]').forEach(function (link) {
		if (link.dataset.page === page) {
			link.setAttribute('aria-current', 'page');
		} else {
			link.removeAttribute('aria-current');
		}
	});

	const heading = contentDiv.querySelector('h2');
	heading.id = 'view-heading';
	heading.setAttribute('tabindex', '-1');
	if (moveFocus) heading.focus();
}

// Use native links and fragment history for navigation between views.
function pageFromHash() {
	const page = window.location.hash.slice(1);
	return ['home', 'appointment', 'signup'].includes(page) ? page : null;
}

document.querySelectorAll('a[data-page]').forEach(function (link) {
	link.addEventListener('click', function (event) {
		if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
			event.metaKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		const page = link.dataset.page;
		if (window.location.hash !== '#' + page) {
			history.pushState(null, '', '#' + page);
		}
		changeContent(page);
	});
});

window.addEventListener('popstate', function () {
	changeContent(pageFromHash() || 'home');
});

document.querySelector('.skip-link').addEventListener('click', function (event) {
	event.preventDefault();
	document.getElementById('view-heading').focus();
});

changeContent(pageFromHash() || 'home', false);
