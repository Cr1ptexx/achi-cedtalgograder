/*
 * Fractional Knapsack  (ex04e2_fknapsack, grader #1516)
 * Chapter    : greedy
 *
 * Idea       :
 * Complexity :
 * Pitfalls   :
 */

#include <bits/stdc++.h>
using namespace std;

int main() {
    double W; cin>>W;
    int n; cin>>n;
    vector<double> w , v;
    vector<pair<double , double>> r;
    for(int i = 0 ; i < n ; i++){
        double val; cin>>val;
        v.push_back(val);
    }
    for(int i = 0 ; i < n ; i++){
        double val; cin>>val;
        w.push_back(val);
    }
    for(int i = 0 ; i < n ; i++){
        r.push_back({v[i]/w[i] , w[i]});
    }
    sort(r.begin() , r.end() , greater<pair<double,double>>());
    int k = 0;
    double sum = 0;
    while(k < n && W-r[k].second >= 0){
        sum += r[k].first*r[k].second;
        W -= r[k].second;
        k++;
    }
    if (k < n) sum += W * r[k].first;
    cout << fixed << setprecision(4) << sum;
}
