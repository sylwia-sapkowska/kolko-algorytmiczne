// Sylwia Sapkowska
// Zadanie Liczba pól
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    if (n % 2 == 0) {
        cout << n * n / 2 << "\n" << n * n / 2 << "\n";
    } else {
        cout << (n * n) / 2 << "\n" << (n * n) / 2 + 1 << "\n";
    }

    return 0;
}