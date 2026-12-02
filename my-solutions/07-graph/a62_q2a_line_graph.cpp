/*
 * กราฟเส้นตรง  (a62_q2a_line_graph, grader #1509)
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
    vector<vector<int>> adj(v);
    for(int i = 0 ; i < e ; i++){
        int a , b; cin>>a>>b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    vector<bool> vis(v , false);
    vector<int> par(v , -1);
    int count = 0;
    for(int i = 0 ; i < v ; i++){
        if(vis[i]) continue;
        queue<int> q;
        q.push(i);
        vis[i] = true;
        int num = 0; bool flaw = false;
        while(!q.empty()){
            int u = q.front(); q.pop();
            num = 0;
            for(auto x : adj[u]){
                num++;
                if(!vis[x]){
                vis[x] = true;
                par[x] = u;
                q.push(x);
                }
                else if(x != par[u]){
                    flaw = true;
                }
            }
            if(num >= 3) flaw = true;
        }
        if(!flaw) count++;
    }
    cout<<count;
}
