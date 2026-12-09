// Sylwia Sapkowska
// Zadanie Dyzio
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;

    for (int i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            cout << i << "\n";
        }
    }
    int s = sqrt(n) - 1;
    for (int i = s; i >= 1; i--) {
        if (n % i == 0) {
            cout << n/i << "\n";
        }
    }

    return 0;
}