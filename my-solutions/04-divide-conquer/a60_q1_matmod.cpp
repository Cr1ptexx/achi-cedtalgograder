/*
 * Matrix Modulo  (a60_q1_matmod, grader #1497)
 * Chapter    : divide-conquer
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

void recur(vector<vector<long long>> &v , vector<vector<long long>> &orig , long long n , int k){
    if(n == 1){
        v[0][0] %= k; v[0][1] %= k;
        v[1][0] %= k; v[1][1] %= k;
        return;
    }
    recur(v , orig , n/2 , k);

    long long a = v[0][0] , b = v[0][1] , c = v[1][0] , d = v[1][1];
    v[0][0] = ((a%k)*(a%k)%k + (b%k)*(c%k)%k) % k;
    v[0][1] = ((a%k)*(b%k)%k + (b%k)*(d%k)%k) % k;
    v[1][0] = ((c%k)*(a%k)%k + (d%k)*(c%k)%k) % k;
    v[1][1] = ((c%k)*(b%k)%k + (d%k)*(d%k)%k) % k;
    if(n%2 == 1){
        a = v[0][0], b = v[0][1], c = v[1][0], d = v[1][1];
        long long x = orig[0][0], y = orig[0][1], z = orig[1][0], w = orig[1][1];
        v[0][0] = ((a % k) * (x % k) % k + (b % k) * (z % k) % k) % k;
        v[0][1] = ((a % k) * (y % k) % k + (b % k) * (w % k) % k) % k;
        v[1][0] = ((c % k) * (x % k) % k + (d % k) * (z % k) % k) % k;
        v[1][1] = ((c % k) * (y % k) % k + (d % k) * (w % k) % k) % k;
    }
}

int main(){
    long long n; cin>>n;
    int k; cin>>k;
    long long a , b , c , d; cin>>a>>b>>c>>d;
    vector<vector<long long>> v = {{a , b},{c , d}};
    vector<vector<long long>> orig = v;
    recur(v , orig , n , k);

    cout << v[0][0] << " " << v[0][1]<<" ";
    cout << v[1][0] << " " << v[1][1];
}