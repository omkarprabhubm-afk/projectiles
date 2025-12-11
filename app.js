// app.js (module)
// CSV export
function exportCSV(){
if(!sim.positions.length) return alert('No trajectory data to export');
const header = ['t','x','y','vx','vy'];
const rows = sim.positions.map(p=>[p.t.toFixed(6),p.x.toFixed(6),p.y.toFixed(6),p.vx.toFixed(6),p.vy.toFixed(6)].join(','));
const csv = [header.join(','), ...rows].join('\n');
const blob = new Blob([csv], {type:'text/csv'});
const url = URL.createObjectURL(blob);
const a = document.createElement('a'); a.href = url; a.download = 'trajectory.csv'; a.click(); URL.revokeObjectURL(url);
}


// Predictions for no-drag analytic values
function updatePredictions(){
const P = params();
const v = P.v0; const th = P.theta; const g = P.g;
const t_flight = (2*v*Math.sin(th))/g;
const h_max = (v*v*Math.pow(Math.sin(th),2))/(2*g);
const range = (v*v*Math.sin(2*th))/g;
$('predictions').innerHTML = `Time of flight (analytic) = ${t_flight.toFixed(3)} s<br/>Max height (analytic) = ${h_max.toFixed(3)} m<br/>Range (analytic) = ${range.toFixed(3)} m`;
}
updatePredictions();


// initialize simulation
resetSimulation();


// keyboard accessibility
canvas.addEventListener('keydown', (e)=>{
if(e.code === 'Space'){ sim.running = !sim.running; e.preventDefault(); }
});


// small validation: warn about large dt
dtIn.addEventListener('change', ()=>{
sim.dt = parseFloat(dtIn.value);
if(sim.dt > 0.02) alert('Large dt may cause instability. Consider dt <= 0.02 for RK4 accuracy.');
});


// allow clicking on canvas to set origin X
canvas.addEventListener('click', (ev)=>{
// nothing blocking; could implement placing start position in future
});


// persist some control values
['speed','angle','gravity','mass','dt','cd','area','rho','restitution'].forEach(id=>{
const el=$(id);
el.addEventListener('change', ()=>{ localStorage.setItem('proj-'+id, el.value); });
const stored = localStorage.getItem('proj-'+id); if(stored) el.value = stored;
});


// ensure we reflect persisted values to outputs
speedOut.textContent = speed.value; angleOut.textContent = angle.value; gravityOut.textContent = gravity.value; cdOut.textContent = cd.value; restOut.textContent = restitution.value;


// end of app.js