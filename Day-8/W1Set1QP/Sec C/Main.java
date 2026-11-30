
class Student {

    int studentId;
    String studentName;

    // Parent class constructor
    Student(int studentId, String studentName) {
        this.studentId = studentId;
        this.studentName = studentName;
    }

    // Parent class method
    void displayDetails() {
        System.out.println("Student ID: " + studentId);
        System.out.println("Student Name: " + studentName);
    }
}

// Child class
class ScholarshipStudent extends Student {

    double scholarshipAmount;

    // Child class constructor
    ScholarshipStudent(int studentId, String studentName, double scholarshipAmount) {
        super(studentId, studentName);
        this.scholarshipAmount = scholarshipAmount;
    }

    // Method Overriding
    @Override
    void displayDetails() {
        System.out.println("Student ID: " + studentId);
        System.out.println("Student Name: " + studentName);
        System.out.println("Scholarship Amount: " + scholarshipAmount);
    }
}

// Main class
public class Main {
    public static void main(String[] args) {

        ScholarshipStudent s1 = new ScholarshipStudent(101, "Sandhya", 25000);

        s1.displayDetails();
    }
}
