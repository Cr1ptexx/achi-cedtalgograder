/*
 * Connected Component  (a60a_q3_component, grader #1508)
 * Chapter    : graph
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int v , e; cin>>v>>e;
    vector<vector<int>> adj(v+1);
    for(int i = 0 ; i < e ; i++){
        int a , b; cin>>a>>b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    int count = 0;
    vector<bool> vis(v+1 , false);
    for(int i = 1 ; i <= v ; i++){
        queue<int> q;
        if(vis[i]) continue;
        count++;
        q.push(i);
        vis[i] = true;
        while(!q.empty()){
            int u = q.front(); q.pop();
            for(int x : adj[u]){
                if(!vis[x]){
                    vis[x] = true; q.push(x);
                }
            }
        }
    }
    cout<<count;
}