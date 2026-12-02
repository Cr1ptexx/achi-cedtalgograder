/*
 * Lawn Mowing  (a64_q1_lawn_mowing, grader #1498)
 * Chapter    : divide-conquer
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    int n , m , k; cin>>n>>m>>k;
    vector<long long> v , real;
    long long sum = 0;
    for(int i = 0 ; i < n ; i++){
        long long val; cin>>val;
        sum += val;
        v.push_back(sum + ((i+1)*k));
        real.push_back(sum);
    }
    for(int i = 0 ; i < m ; i++){
        long long l , cost; cin>>l>>cost;
        int lo = l , hi = v.size()-1;
        int cur = (hi+lo)/2;
        while(lo <= hi){
        if(l > 0){
            if(v[cur]-v[l-1] <= cost){
                lo = cur+1;
                cur = (hi+lo)/2;
            }else if(v[cur]-v[l-1] > cost){
                hi = cur-1;
                cur = (hi+lo)/2;
                }
            }else{
                if(v[cur] <= cost){
                    lo = cur+1;
                    cur = (hi+lo)/2;
                }else{
                    hi = cur-1;
                    cur = (hi+lo)/2;
                    }
            }
        }
        if(l>0)
        cout<<real[hi]-real[l-1]<<endl;
        else cout << (hi >= 0 ? real[hi] : 0) << endl;
    }
}

