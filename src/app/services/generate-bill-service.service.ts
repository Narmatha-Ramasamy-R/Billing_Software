import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { Constant } from '../constants/constant';
import 'rxjs/add/operator/catch';

@Injectable({
  providedIn: 'root'
})
export class GenerateBillServiceService {
 
  url: any;
  retry: any;
  constructor(private http: HttpClient) { }
  httpOptions = {

    headers: new HttpHeaders({
      'content-type': 'application/json'
    })
  }
  get_branchs(): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/point_origin?id=").pipe(retry(2))
  }
  get_customer(org_id): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/customer_by_origin?origin_id=" + org_id + "&customer_id=-1").pipe(retry(2))
  }
  customer_list_by_org(org, br): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/customer_based_org?id=" + org + '&branch=' + br).pipe(retry(2))
  }
  getNextSl(org,br,flag): Observable<any> {
    return this.http.get(Constant.CONSTANT_API2+ "sp_admin_bill_invoice_get_next_sno_new?id=" + org+'&branch='+br+'&flag='+flag).pipe(retry(2))
    // return this.http.get(Constant.CONSTANT_API + "read/next_sl_no?org=" + org).pipe(retry(2))
  }
  get_payment(): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/payment_modes").pipe(retry(2))
  }
  get_service(): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/transit_type").pipe(retry(2));
  }
  getOrg(): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/organization").pipe(retry(2));
  }
  getbill_report(datas): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/bill_invoice_list?customer_id=" + datas.customer
      + "&from_date=" + datas.from_date + "&to_date=" + datas.to_date + "&payment_mode="
      + datas.payment + "&invoice_id=&invoice_no=&transit=" + datas.transit).pipe(retry(2))
  }
  sp_billing_invoice_report_list_multiple_bill(datas): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/sp_billing_invoice_report_list_multiple_bill?customer_id=" + datas.customer
      + "&from_date=" + datas.from_date + "&to_date=" + datas.to_date + "&payment_mode="
      + datas.payment + "&invoice_id=&invoice_no=&transit=" + datas.transit).pipe(retry(2))
  }
  getbooking_report(datas): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/booking_list?customer_id=" + datas.customer
      + "&from_date=" + datas.from_date + "&to_date=" + datas.to_date).pipe(retry(2))
  }
  bill_gen(data, no): Observable<any> {
    return this.http.post(Constant.CONSTANT_API + 'generate/customer_bill?no=' + no, JSON.stringify(data), this.httpOptions).pipe(retry(2))
  }
  bill_gen1(data, no): Observable<any> {
    return this.http.post(Constant.CONSTANT_API + 'generate/sp_admin_panel_generate_multiple_customer_bill_new?no=' + no, JSON.stringify(data), this.httpOptions).pipe(retry(2))
  }
  bill_gen1_new(data,no): Observable<any> {
    return this.http.post(Constant.CONSTANT_API2 + 'generate/sp_admin_panel_generate_multiple_customer_bill_new_new?no=' + no, JSON.stringify(data), this.httpOptions).pipe(retry(2))
  }
  update_othercharges(data): Observable<any> {
    return this.http.post(Constant.CONSTANT_API2 + 'generate/update_o_add_charge_inter_details_billing', JSON.stringify(data), this.httpOptions).pipe(retry(2))
  }
  get_origin_code(id): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + 'read/point_origin_code?id=' + id).pipe(retry(2))
  }
  getTariffRate(
    customer_name: any,
    origin_name: any,
    destination_name: any,
    service_type: any,
    shipment_type: any,
    payment_mode: any,
    shipment_weight: any,
    awb_type: any
) {
    return this.http.get(
        'http://13.202.251.155:81/Selva_Express/billing_php/index.php/sp_customer_tarrif_rate_select_booking?' +
        'customer_name=' + customer_name +
        '&origin_name=' + origin_name +
        '&destination_name=' + destination_name +
        '&service_type=' + service_type +
        '&shipment_type=' + shipment_type +
        '&payment_mode=' + payment_mode +
        '&shipment_weight=' + shipment_weight +
        '&awb_type=' + awb_type
    );
}
DeleteBill(id){
  return this.http.get(Constant.CONSTANT_API + 'delete/sp_o_ac_hawb_bill_no_delete?id='+id).pipe(retry(2));

}
DeleteBill_new(id){
  return this.http.delete(Constant.CONSTANT_API2 + 'sp_o_ac_hawb_inter_bill_no_delete?bill_no='+id).pipe(retry(2));

}
get_alpha(awbtype) {
  return this.http.get('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/operation/getMawb?awbtype=' + awbtype).pipe(retry(2))
}
get_vendor(){
  return this.http.get('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/master/getVendor').pipe(retry(2))
}
sp_customer_interbill_generation_list(datas): Observable<any> {
  return this.http.get('http://13.202.251.155:81/Selva_Express/billing_php/index.php/' + "sp_customer_interbill_generation_list?from_date=" + datas.from_date
    + "&to_date=" + datas.to_date + "&org_id=" + datas.org_id + "&awb_type="
    + datas.awb_type + "&courier_name=" + datas.courier_name).pipe(retry(2))
}
}
