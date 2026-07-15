
document.addEventListener('DOMContentLoaded', ()=>{
	const dailyInput = document.getElementById('daily-kwh');
	const sunInput = document.getElementById('sun-hours');
	const panelInput = document.getElementById('panel-watt');
	const lossesInput = document.getElementById('losses');
	const btn = document.getElementById('calc-btn');
	const result = document.getElementById('result');
	const year = document.getElementById('year');
	year.textContent = new Date().getFullYear();

	function format(n){ return Math.round(n*100)/100 }

	btn.addEventListener('click', ()=>{
		const daily = parseFloat(dailyInput.value);
		const sun = parseFloat(sunInput.value) || 0;
		const panelW = parseFloat(panelInput.value) || 0;
		const losses = Math.min(Math.max(parseFloat(lossesInput.value)||0,0),50)/100;

		if(!daily || !sun || !panelW){
			result.innerHTML = '<strong>Please enter daily kWh, sun hours, and panel wattage.</strong>';
			return;
		}

		// panels = ceil( (daily_kwh*1000) / (panel_watt * sun_hours * (1 - losses)) )
		const neededWatts = (daily*1000) / (sun * (1 - losses));
		const panels = Math.ceil(neededWatts / panelW);
		const systemKw = (panels * panelW)/1000;
		const estCost = format(systemKw * 1200); // rough $/kW installed
		const co2SavedKgPerYear = format(daily * 365 * 0.7); // approx. 0.7kg CO2 per kWh avoided

		result.innerHTML = `
			<strong>Estimated panels needed:</strong> ${panels} panels<br>
			<strong>System size:</strong> ${format(systemKw)} kW<br>
			<strong>Estimated installed cost:</strong> $${estCost} (approx.)<br>
			<strong>Estimated CO₂ avoided per year:</strong> ${co2SavedKgPerYear} kg
		`;
	});
});
