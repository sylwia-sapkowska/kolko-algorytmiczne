// Sylwia Sapkowska
// Zadanie Dwójki
#include <bits/stdc++.h>
using namespace std;

int main() {
    long long x;
    cin >> x;
    long long ile_poteg = 0;
    long long potega = 1;
    while (potega <= x) {
        ile_poteg++;
        potega *= 2;
    }
    cout << ile_poteg << "\n";

    return 0;
}