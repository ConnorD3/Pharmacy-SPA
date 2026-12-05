function changeContent(page) {
	var contentDiv = document.getElementById('content');
	switch (page) {
		case 'home':
			contentDiv.innerHTML = `
				<h2>
					Welcome to CrissCross Pharmacy!
				</h2>
				<p>
					Please explore our various services and offerings:
				</p>
				<div class="link-container">
					<div class="service-card background-image" style="background-image: url(&quot;&quot;);">
						<div class="box-icon">
							<img decoding="async" src="" alt="pharmacy 3">
						</div>
						<h3 class="box-title title">
							<a href="">Prescribing Services</a>
						</h3>
						<a href="" class="">Read More</a>
					</div>
					<div class="service-card background-image" style="background-image: url(&quot;&quot;);">
						<div class="box-icon">
							<img decoding="async" src="https://whitecrossdispensary.com/wp-content/uploads/2022/08/pharmacy-3.png" alt="pharmacy 3">
						</div>
						<h3 class="box-title title">
							<a href="">Prescribing Services</a>
						</h3>
						<a href="" class="">Read More</a>
					</div>	
				</div>	
			`;
			break;
		case 'appointment':
			contentDiv.innerHTML = `
				<h2>Need an appointment? Book here!</h2>
				<section aria-labelledby="notice-time">
					  <h3 id="notice-time">Notice</h2>
					  <p>Appointment can be booked between the hours of 10 AM and 4 PM.</p>
				</section>
				<label for="date-form">Please enter the date of your appointment.</label>
				<form id="date-form">
					<label for="app-month">Select a month:</label>
					<select id="app-month" required>
						  <option value="">-- Select a month --</option>
						  <option>1</option>
						  <option>2</option>
						  <option>3</option>
						  <option>4</option>
						  <option>5</option>
						  <option>6</option>
						  <option>7</option>
						  <option>8</option>
						  <option>9</option>
						  <option>10</option>
						  <option>11</option>
						  <option>12</option>
					</select>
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
					</select>
					<label for="app-time">Select a time:</label>
					<select id="time-slot" required>
						  <option value="">-- Select a time --</option>
						  <option>10:00 AM</option>
						  <option>10:30 AM</option>
						  <option>11:00 AM</option>
						  <option>11:30 AM</option>
						  <option>12:00 PM</option>
						  <option>12:30 PM</option>
						  <option>1:00 PM</option>
						  <option>1:30 PM</option>
						  <option>2:00 PM</option>
						  <option>2:30 PM</option>
						  <option>3:00 PM</option>
						  <option>3:30 PM</option>
						  <option>4:00 PM</option>
					</select>
					<label for="date-button">Submit your appointment date</label>
					<button type="submit" id="date-button">Submit</button>
				</form>';
				document.getElementById('date-form').addEventListener('submit', function(event) {
				    event.preventDefault();
				    this.reset();
				  });
				
			break;
		case 'order':
			contentDiv.innerHTML = 
				`<h2>Contact Us</h2> 
				<p>
					Feel free to reach out to us!
				</p> 
				<form> 
				<label for="name">Name:</label> 
				<input type="text" id="name" name="name" 
						placeholder="Your Name" required>
				<label for="email">Email:</label> 
				<input type="email" id="email" name="email" 
						placeholder="Your Email" required>
				<label for="message">Message:</label> 
				<textarea id="message" name="message" 
							placeholder="Your Message" 
							rows="4" required>
					</textarea>
				<button type="submit">Send Message</button> 
				</form>`;
			break;

		default:
			contentDiv.innerHTML = '<h2>Page not found!</h2>';
	}
}
