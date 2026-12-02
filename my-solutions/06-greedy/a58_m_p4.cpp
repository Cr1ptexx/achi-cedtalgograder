/*
 * Interval Selection (a58)  (a58_m_p4, grader #1519)
 * Chapter    : greedy
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin>>n;
    vector<pair<int , int>> v(n);
    for(int i = 0 ; i < n ; i++){
        cin>>v[i].second;
    }
    for(int i = 0 ; i < n ; i++){
        cin>>v[i].first;
    }
    sort(v.begin() , v.end());
    int end = 0 , count = 0 , prev;
    for(int i = 0 ; i < v.size() ; i++){
        if(i == 0){
            end = v[i].first; count++;
            prev = i;
            continue;
        }
        if(v[i].second < v[prev].first){
            continue;
        }else{
            count++;
            prev = i;
        }
    }
    cout<<count;
}
