/*
 * Larger Restaurant  (ex01m3, grader #1494)
 * Chapter    : divide-conquer
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;
vector<int> t;

long long count(long long mid){
    long long total = 0;
    for(int i = 0 ; i < t.size() ; i++){
        total += mid / t[i] + 1;
    }
    return total;
}

int main() {
    int n , a; cin>>n>>a;
    
    for(int i = 0 ; i < n ; i++){
        int time; cin>>time;
        t.push_back(time);
    }
    for(int i = 0 ; i < a ; i++){// main q loop
        long long lo = 0 , hi = 1e15 , q; cin>>q;
        long long mid = (lo+hi)/2;
        long long cur;
        while(lo <= hi){
            mid = (lo+hi)/2;
            cur = count(mid);
            if(cur >= q){
                hi = mid -1;
            }
            else{
                lo = mid + 1;
            }
        }
        cout<<lo<<endl;
    }
}
