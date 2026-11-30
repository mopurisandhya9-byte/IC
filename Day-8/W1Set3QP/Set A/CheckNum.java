public class CheckNum {
    public static void main(String[] args) {
        int x = 67;
        if (x % 5 == 0 && x % 11 == 0) {
            System.out.println("Divisible by 5 and 11");
        } else {
            System.out.println("Not Divisible by 5 and 11");
        }
    }
}
