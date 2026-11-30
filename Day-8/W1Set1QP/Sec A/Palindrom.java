public class Palindrom {
    public static void main(String[] args) {
        int num = 122;
        int realnum = num;
        int reverse = 0;
        while (num > 0) {
            int digit = num % 10;
            reverse = reverse * 10 + digit;
            num = num / 10;
        }
        if (realnum == 121)
            System.out.println("Palindrom");

        else {
            System.out.println("Not Palindome");
        }

    }
}
