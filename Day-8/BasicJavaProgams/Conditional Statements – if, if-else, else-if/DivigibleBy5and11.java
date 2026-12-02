public class DivigibleBy5and11 {
    public static void main(String[] args) {
        double d = 55.01;
        if (d % 5 == 0 && d % 11 == 0) {
            System.out.println("num is divisible by both 5 and 11");
        } else {
            System.out.println("Not Divisible");
        }
    }
}
