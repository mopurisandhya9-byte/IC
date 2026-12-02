public class LargestOfThreeNums {
    public static void main(String[] args) {
        int a = 56;
        int b = 67;
        int c = 45;
        if (a > b && a > c) {
            System.out.println("Largest num = " + a);
        } else if (b > c) {
            System.out.println("Largest num = " + b);
        } else {
            System.out.println("Largest num = " + c);
        }
    }
}
