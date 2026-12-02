/*
 * SackKnap  (da68_f2_sackknap, grader #1732)
 * Chapter    : dp
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */


#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, V;
    cin>>n>>V;
    const long long INF = LLONG_MAX /2;
    vector<long long> dp(V+1 , INF);
    dp[0] = 0;

    for(int i = 0 ; i < n ; i++){
        int w , p; cin>>w>>p;
        for(int j = V ; j>=w ; j--){
            if(dp[j-w] < INF){
                dp[j] = min(dp[j] , dp[j-w]+p);
            }
        }
    }
    cout<<((dp[V] < INF) ? dp[V] : -1);
}
