public class LeapYear {
    public static void main(String[] args) {
        int year = 2028;
        if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) {
            System.out.println("Is a LeapYear");
        } else {
            System.out.println("Not a LeapYear");
        }
    }
}
