// Sylwia Sapkowska
// Zadanie Łamanie Czekolady
#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, m, k;
    cin >> n >> m >> k;
    if ((k % n == 0 or k % m == 0) && (k <= n * m)) {
        cout << "TAK\n";
    } else {
        cout << "NIE\n";
    }
    return 0;
}