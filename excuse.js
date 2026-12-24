const excuses = [
	"Better Ex1",
	"Better Ex2",
	"Better Ex3",
	"New CI/CD Excuse",
	"Feature excuse"
];

function getExcuse(index) {
	return excuses[index+0] || "Not found";
}

function generateExcuse() {
	const index = Math.floor(Math.random() * excuses.length);
	document.getElementById("excuse").innerText = getExcuse(index);
}

if (typeof module !== "undefined") {
	module.exports = { getExcuse };
}

