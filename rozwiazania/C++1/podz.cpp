// Sylwia Sapkowska
// Zadanie Podzielne
#include <bits/stdc++.h>
using namespace std;

long long ile_podz_przez(long long x, long long przez_co) {
    // zwraca, ile jest liczb od 1 do x które są podzielne przez liczbę `przez_co`.
    return x / przez_co;
}

int main() {
    long long a, b;
    cin >> a >> b;    

    long long do_b = ile_podz_przez(b, 3)   + ile_podz_przez(b, 5)   - ile_podz_przez(b, 15);
    long long do_a = ile_podz_przez(a-1, 3) + ile_podz_przez(a-1, 5) - ile_podz_przez(a-1, 15);
    cout << do_b - do_a << "\n";

    return 0;
}