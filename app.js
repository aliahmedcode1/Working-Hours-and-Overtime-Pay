var hour = +prompt("Enter working hours");
var rate = +prompt("Enter hourly rate");

if (hour > 40 && rate > 200) {
    console.log('Overtime pay applicable');
    
}else if (hour > 40 && rate < 200) {
    console.log('No overtime pay applicable');

}else if (hour <= 40 && rate <= 200) {
    console.log('No overtime ');
}