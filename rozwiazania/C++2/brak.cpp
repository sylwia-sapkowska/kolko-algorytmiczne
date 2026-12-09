// Sylwia Sapkowska
// Zadanie Brakująca cyfra
#include <bits/stdc++.h>
using namespace std;

int main() {
    string s; cin >> s;
    int suma = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] >= '0' && s[i] <= '9') {
            suma += s[i] - '0';
        }
    }
    suma %= 9;
    suma = 9 - suma;
    cout << suma << "\n";

    return 0;
}