const excuses = [
	"Ex1",
	"Ex2",
	"Ex3"
];

function getExcuse(index) {
	return excuses[index+1] || "Not found";
}

function generateExcuse() {
	const index = Math.floor(Math.random() * excuses.length);
	document.getElementById("excuse").innerText = getExcuse(index);
}

