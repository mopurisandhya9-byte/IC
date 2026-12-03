import java.util.Scanner;

public class CharacterIsVowel {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        System.out.println("Enter a Character:");
        char ch = sc.next().charAt(0);

        switch (ch) {

            case 'a': {
                System.out.println(ch + " is vowel");
                break;
            }
            case 'e': {
                System.out.println(ch + "Is a vowel");
                break;
            }
            case 'i': {
                System.out.println(ch + "Is a vowel");
                break;
            }
            case 'o': {
                System.out.println(ch + "Is a vowel");
                break;
            }
            case 'u': {
                System.out.println(ch + "Is a vowel");
                break;
            }
            default:
                System.out.println(ch + " Is not a vowel ");
                break;

        }
    }
}
