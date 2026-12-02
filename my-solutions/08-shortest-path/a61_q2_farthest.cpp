/*
 * เมืองไกลสุด  (a61_q2_farthest, grader #1523)
 * Chapter    : shortest-path
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin>>n;
    vector<vector<int>> adj(n+1 , vector<int>(n+1));
    for(int i = 1 ; i <= n ; i++){
        for(int j = 1 ; j <= n ; j++){
            cin>>adj[i][j];
        }
    }
    long long INF = LLONG_MAX/4;
    vector<long long> dist(n+1 , INF);
    set<pair<int , int>> s;
    dist[1] = 0;
    s.insert({0 , 1});
    while(!s.empty()){
        auto [d , v] = *s.begin();
        s.erase(s.begin());
        for(int j = 1 ; j <= n ; j++){
            if(adj[v][j] != -1){
                int w = adj[v][j];
                if(dist[j] > dist[v] + w){
                    s.erase({dist[j] , j});
                    dist[j] = dist[v] +w;
                    s.insert({dist[j] , j});
                }
            }
        }
    }
    long long ans = *max_element(dist.begin() + 1, dist.end());
    if (ans == INF) ans = -1;
    cout << ans << "\n";
}
