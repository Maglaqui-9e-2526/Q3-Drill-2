function circleArea() {
    var radius = document.getElementById("num1").value;
    radius = Number(radius);
    var area = Math.PI * radius * radius;
    document.getElementById("num2").value = area.toFixed(2);
}