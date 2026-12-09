// Sylwia Sapkowska
// Zadanie Dzielniki
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;

    for (int i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            cout << i << "\n";
        }
    }
    int s = sqrt(n);
    for (int i = s; i >= 1; i--) {
        if (n % i == 0 && i * i != n) {
            cout << n/i << "\n";
        }
    }

    return 0;
}