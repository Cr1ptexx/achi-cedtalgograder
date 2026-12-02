/*
 * Number Triangles  (ex02m1_triangle, grader #1592)
 * Chapter    : dp
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;


int main() {
    vector<int> v;
    int n; cin>>n;
    for(int i = 0 ; i < n*(n+1)/2 ; i++){
        int val; cin>>val;
        v.push_back(val);
    }
    vector<int> mem(v.size() , 0);
    mem[0] = v[0];
    int k = 0;
    int ans = v[0];
    for(int i = 1 ; i < n ; i++){
        for(int j = 0 ; j < i ; j++){
            mem[k+i] = max(mem[k] + v[k+i] , mem[k+i]);
            mem[k+i+1] = max(mem[k] + v[k+i+1] , mem[k+i+1]);
            ans = max(max(mem[k+i] , mem[k+i+1]) , ans);
            k++;
        }
    }
    cout<<ans;
}
