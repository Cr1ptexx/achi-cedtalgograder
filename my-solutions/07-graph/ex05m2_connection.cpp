/*
 * Connection  (ex05m2_connection, grader #1510)
 * Chapter    : graph
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int N , E , K; cin>>N>>E>>K;
    vector<vector<int>> adj(N);
    for(int i = 0 ; i < E ; i++){
        int a , b; cin>>a>>b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    int max = 0; 
    for(int i = 0 ; i < N ; i++){
        vector<bool> vis(N , false);
        queue<int> q; int count = 1;
        q.push(i);
        vis[i] = true;
        for(int k = 0 ; k < K ; k++){
            int sz = q.size();
            while(sz != 0){
                int u = q.front(); q.pop();
                for(auto x : adj[u]){
                    if(vis[x] == true) continue;
                    vis[x] = true;
                    q.push(x);
                    count++;
                }
                sz--;
            }
        }
        if(count > max) max = count;
    }
    cout<<max;
}
