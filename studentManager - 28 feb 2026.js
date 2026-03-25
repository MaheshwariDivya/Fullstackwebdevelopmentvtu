// Create array to store students
let students = [];

// Add student data
students.push({ name: "Divya", marks: [85, 90, 78] });
students.push({ name: "Asha", marks: [88, 76, 95] });
students.push({ name: "Ravi", marks: [70, 80, 65] });

// Function to calculate average
function calculateAverage(marks) {
    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    return sum / marks.length;
}

// Display student details
for (let i = 0; i < students.length; i++) {
    let student = students[i];
    let avg = calculateAverage(student.marks);

    console.log("Name:", student.name);
    console.log("Marks:", student.marks);
    console.log("Average:", avg);
    console.log("----------------------");
}