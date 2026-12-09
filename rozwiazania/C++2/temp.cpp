// Sylwia Sapkowska
// Zadanie Temperatury
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    vector<int>a(n+1);
    for (int i = 1; i <= n; i++) cin >> a[i];

    int x; cin >> x;
    vector<int>dni;
    for (int i = 1; i <= n; i++) {
        if (a[i] == x) {
            dni.emplace_back(i);
        }
    }
    cout << (int)dni.size() << " ";
    for (auto x: dni) cout << x << " ";
    cout << "\n";

    return 0;
}