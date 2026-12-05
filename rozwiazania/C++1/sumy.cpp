// Sylwia Sapkowska
// Zadanie Sumy
// Uwaga! To rozwiązanie otrzymuje 70 punktów, aby otrzymać 100, należy 
// użyć Pythona lub zaimplementować w C++ własne dodawanie i mnożenie (polecam gorąco dla treningu!)
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        ans += x * (i + 1) * (n - i);
    }
    cout << ans << "\n";

    return 0;
}