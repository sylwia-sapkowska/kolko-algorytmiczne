// Sylwia Sapkowska
// Zadanie Bankiet
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    vector<int>a(n+1);
    for (int i = 1; i <= n; i++) cin >> a[i];

    vector<bool>vis(n+1);
    int ans = 0;
    for (int i = 1; i <= n; i++) {
        if (vis[i]) continue;
        int v = i;
        ans++;
        while (!vis[v]) {
            vis[v] = 1;
            v = a[v];
        }
    }
    cout << ans << "\n";

    return 0;
}