/*
 * เมืองปิด  (da68_f2_closed_city, grader #1734)
 * Chapter    : shortest-path
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int n , m , k; cin>>n>>m>>k;
    vector<bool> closed(n+1 , false);
    for(int i = 0 ; i < k ; i++){
        int x; cin>>x; closed[x] = true;
    }
    vector<vector<pair<int , int>>> adj(n+1);
    for(int i = 0 ; i < m ; i++){
        int a , b , c; cin>>a>>b>>c;
        if(closed[a] || closed[b]) continue;
        adj[a].push_back({b , c});
        adj[b].push_back({a , c});
    }
    const long long INF = LLONG_MAX/4;
    vector<long long> dist(n+1 , INF);
    set<pair<int , int>> s;
    dist[1] = 0;
    s.insert({0 , 1});
    while(!s.empty()){
        auto[d , u] = *s.begin();
        s.erase(s.begin());
        for(auto [v , w] : adj[u]){
            if(dist[v] > dist[u]+w){
                s.erase({dist[v] , v});
                dist[v] = dist[u]+w;
                s.insert({dist[v] , v});
            }
        }
    }
    cout<<dist[n]<<endl;
}
