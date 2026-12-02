/*
 * Degree in Graph  (a65_q0_degrees, grader #1595)
 * Chapter    : graph
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    std::ios_base::sync_with_stdio(false); std::cin.tie(0);
    int n; cin>>n;
    vector<int> v;
    for(int i = 0 ; i < n ; i++){
        int count = 0;
        for(int j = 0 ; j < n ; j++){
            int val; cin>>val;
            if(val == 1) count++;
        }
        if(count >= v.size()) v.resize(count+1);
        v[count]++;
    }
    for(auto x : v){
        cout<<x<<" ";
    }
}
