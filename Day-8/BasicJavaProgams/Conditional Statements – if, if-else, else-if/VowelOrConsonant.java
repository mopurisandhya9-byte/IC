import java.lang.invoke.ConstantBootstraps;

public class VowelOrConsonant {
    public static void main(String[] args) {
        char ch = 'a';

        if ((ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') ||
                (ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U')) {
            System.out.println("Char is a Vowel = " + ch);
        } else {
            System.out.println("Is a Consonent");
        }
    }
}
