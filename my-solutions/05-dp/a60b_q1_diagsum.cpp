/*
 * Diagonal Sum  (a60b_q1_diagsum, grader #1505)
 * Chapter    : dp
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;


int main() {
    int n; cin>>n;
    vector<vector<int>> v(n , vector<int>(n));
    for(int i = 0 ; i < n ; i++){
        for(int j = 0 ; j < n ; j++){
            cin>>v[i][j];
        }
    }
    int ans = INT_MIN;
    vector<vector<int>> dp(n , vector<int>(n));
    for(int i = 0 ; i < n ; i++){
        for(int j = 0 ; j < n ; j++){
            int prev = (i>0 && j >0) ? dp[i-1][j-1] : 0;
            dp[i][j] = v[i][j] + max(0, prev);
            ans = max(ans , dp[i][j]);
        }
    }
    cout<<ans;
}
