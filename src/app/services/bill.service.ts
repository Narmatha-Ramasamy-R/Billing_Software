import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import  { retry,catchError } from 'rxjs/operators';
import { Constant } from '../constants/constant';
import { endTimeRange } from '@angular/core/src/profile/wtf_impl';
@Injectable({
  providedIn: 'root'
})
export class BillService {

  constructor(private http: HttpClient ) { }
     httpOptions={
	headers:new HttpHeaders({
		'content-type':'application/json'
	})
}
getBranch():Observable<any> {
  return this.http.get(Constant.CONSTANT_API + 'read/point_origin?id=').pipe(retry(2))
}
getcharge(id):Observable<any> {
  return this.http.get(Constant.CONSTANT_API + 'get_Hawb_Details?ip_hawb_id=' +id).pipe(retry(2))
}
getOrigin_by_login(id):Observable<any> {
  return this.http.get(Constant.CONSTANT_API + 'read/origin_code_by_login?id='+id).pipe(retry(2))
}
get_payment():Observable<any>{
    return this.http.get(Constant.CONSTANT_API + "read/payment_modes").pipe(retry(2))
}
get_stock_report(id):Observable<any>{
    return this.http.get(Constant.CONSTANT_API + "read/stock_report?id="+id).pipe(retry(2));  
}
get_shipment_type():Observable<any>{
  return this.http.get(Constant.CONSTANT_API + "read/shipment_type").pipe(retry(2));
}
get_service():Observable<any>{
  return this.http.get(Constant.CONSTANT_API +"read/transit_type").pipe(retry(2));
}
get_destination():Observable<any>{
  return this.http.get(Constant.CONSTANT_API +"read/delivery_locations").pipe(retry(2));
}
getCus(origin_client_id):Observable<any> {
  return this.http.get(Constant.CONSTANT_API + 'read/customer_by_origin?origin_id='
  	+origin_client_id+'&customer_id=-1').pipe(retry(2))
}
getTab(datas):Observable<any> {
  return this.http.get(Constant.CONSTANT_API + 'read/invoice_bill_list?origin_id='+
  	datas.origin_id+'&customer='+datas.origin_client_id+'&from_date='+
  	datas.from_date+'&to_date='+datas.to_date).pipe(retry(2))
}
getTabInter(datas):Observable<any> {
  return this.http.get(Constant.CONSTANT_API2 + 'sp_inter_billing_invoice_bill_list?origin_id='+
  	datas.origin_id+'&from_date='+
  	datas.from_date+'&to_date='+datas.to_date).pipe(retry(2))
}
getTabInterPayment(datas):Observable<any> {
  return this.http.get(Constant.CONSTANT_API2 + 'sp_billing_invoice_bill_list_paid_unpaid_list?origin_id='+
  	datas.origin_id+'&from_date='+
  	datas.from_date+'&to_date='+datas.to_date+'&customer_id='+datas.origin_client_id+'&flag='+datas.flag).pipe(retry(2))
}
 getbooking_report(datas):Observable<any>{
    return this.http.get(Constant.CONSTANT_API + "read/booking_list?customer_id="+datas.origin_client_id
    +"&from_date="+datas.from_date +"&to_date="+datas.to_date ).pipe(retry(2))
  }
  getbooking_report_gst(datas):Observable<any>{
    return this.http.get(Constant.CONSTANT_API + "read/booking_list_gst?customer_id="+datas.origin_client_id
    +"&from_date="+datas.from_date +"&to_date="+datas.to_date ).pipe(retry(2))
  }
getTally(datas):Observable<any> {
  return this.http.get(Constant.CONSTANT_API + 'read/invoice_bill_list_tally?origin_id='+
    datas.origin_id+'&customer='+datas.origin_client_id+'&from_date='+
    datas.from_date+'&to_date='+datas.to_date).pipe(retry(2))
}
getbillexport(datas):Observable<any> {
  return this.http.get(Constant.CONSTANT_API + 'read/invoice_bill_list_export?origin_id='+
    datas.origin_id+'&customer='+datas.origin_client_id+'&from_date='+
    datas.from_date+'&to_date='+datas.to_date).pipe(retry(2))
}
getPdfP(datas2):Observable<any> {
  return this.http.get(Constant.CONSTANT_API + 'download/generate_domestic_bill?bill_no='
    +datas2.hawb_billingInvoice_no+'&customer_acc='+datas2.client_id+
    '&invoice_base=&current_date='+datas2.billing_date+
    '&origin_branch_id=&print_logo='+datas2.remove_logo+'&print_address='+datas2.remove_address+'&paymentTypeDisplayName='
    +datas2.payment_mode+'&cgst='+datas2.cgst+'&sgst='+datas2.sgst).pipe(retry(2))
}
irnNoUpdate(data):Observable<any>{
  return this.http.post(Constant.CONSTANT_API + 'update/irnNoUpdate',JSON.stringify(data),this.httpOptions).pipe(retry(2));
}
getPdfExcel(datas2):Observable<any> {
  
  return this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balajii/bill/print/report/write',JSON.stringify(datas2),this.httpOptions).pipe(retry(2))
}
getPdfSpring1(datas2):Observable<any> {
  return this.http.post('http://65.0.1.125:8080/blue_wings_inovice/bluewings/bill/print/report/BlueWingsInvoicePrint',JSON.stringify(datas2),this.httpOptions).pipe(retry(2))
}
getPdfSpring(datas2):Observable<any> {
  return this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generateInvoicePrint',JSON.stringify(datas2),this.httpOptions).pipe(retry(2))
}
getExcel(datas2):Observable<any> {
  return this.http.post('http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/generateInvoiceExcel_Report',JSON.stringify(datas2),this.httpOptions).pipe(retry(2))
}
getPdfL(datas2):Observable<any> {
  return this.http.get(Constant.CONSTANT_API + 'download/generate_domestic_bill_L?bill_no='
    +datas2.hawb_billingInvoice_no+'&customer_acc='+datas2.client_id+
    '&invoice_base=&current_date='+datas2.billing_date+
    '&origin_branch_id=&print_logo='+datas2.remove_logo+'&print_address='+datas2.remove_address+'&paymentTypeDisplayName='
    +datas2.payment_mode+'&cgst='+datas2.cgst+'&sgst='+datas2.sgst).pipe(retry(2))
}
getPdf_viewlist(data):Observable<any>{
  return this.http.get(Constant.CONSTANT_API + 'download/generate_domestic_bill?bill_no='
    +data.hawb_billingInvoice_no+'&customer_acc='+data.client_name+'&invoice_base=&current_date='
    +data.billing_date+'&origin_branch_id=&print_logo='+data.remove_logo+'&print_address='+data.remove_address+
    '&paymentTypeDisplayName=undefined')
}
getList(hawb_billingInvoice_no):Observable<any>{
  return this.http.get(Constant.CONSTANT_API + 'read/invoice_bill_by_no?id=&bill_no='
    +hawb_billingInvoice_no+'&customer_id=&from_date=&to_date=').pipe(retry(2))
}
get_origin():Observable<any>{
  return this.http.get(Constant.CONSTANT_API + 'read/point').pipe(retry(2));
}
get_issue(data):Observable<any>{
  return this.http.get(Constant.CONSTANT_API + 'invoice_issuing?starting_number='
    +data.starting_number+'&ending_number='+data.ending_number+'&origin='+data.point_id).pipe(retry(2));
}
get_issue_export(data):Observable<any>{
  return this.http.get(Constant.CONSTANT_API + 'invoice_issuing_export?starting_number='
    +data.starting_number+'&ending_number='+data.ending_number+'&origin='+data.point_id).pipe(retry(2));
}
get_bill_details(bill_no):Observable<any>{
  return this.http.get(Constant.CONSTANT_API + 'read/invoice?invoice_no='+bill_no).pipe(retry(2));
}
delete_invoice(id):Observable<any>{
  return this.http.get(Constant.CONSTANT_API + 'delete/invoice_bill?id='+id).pipe(retry(2));
}
Addto(id):Observable<any>{
  return this.http.get(Constant.CONSTANT_API + 'read/bill_invoice_list?customer_id=&from_date=&to_date=&payment_mode=&invoice_id=&invoice_no='+id).pipe(retry(2));
}
add_sinle_bill(data):Observable<any>{
  return this.http.post(Constant.CONSTANT_API + 'generate/single_customer_bill',JSON.stringify(data),this.httpOptions).pipe(retry(2));
}
upadte_date(data):Observable<any>{
  return this.http.post(Constant.CONSTANT_API + 'update/generated_bill',JSON.stringify(data),this.httpOptions).pipe(retry(2));
}
update_charge(data):Observable<any>{
  return this.http.put(Constant.CONSTANT_API + 'update_charges',JSON.stringify(data),this.httpOptions).pipe(retry(2));
} 
verify_tally(data):Observable<any>{
  return this.http.post(Constant.CONSTANT_API + 'insert/verify_tally',JSON.stringify(data),this.httpOptions).pipe(retry(2));
}
getLogin(data) : Observable<Object> {
    let url=Constant.CONSTANT_API+"api/admin_panel_login";

    return this.http.post(`${url}`,data);
  }
  

  // gettrack_142(track_number) 
  // {
  //   return this.http.get('https://stcargo.net/ST_Master/ST_Master_php/index.php/get_track_142?track_number='+ track_number).pipe(retry(2))
  // }
  // gettrack_117(track_number) 
  // {
  //   return this.http.get('https://stcargo.net/ST_Master/ST_Master_php/index.php/get_track_117?track_number='+ track_number).pipe(retry(2))
  // }
  gettrack_142(inv_no) 
  {
    return this.http.get('http://13.202.251.155:81/Selva_Express/billing_php/index.php/get_tracking_details?inv_no='+ inv_no).pipe(retry(2))
  }
  gettrack_117(inv_no) 
  {
    return this.http.get('http://13.202.251.155:81/Selva_Express/billing_php/index.php/get_tracking_summary?inv_no='+ inv_no).pipe(retry(2))
  }
  // ========EDIT(BILLVIEW)======
  get_editinvoice(invoice_no) {
    return this.http.get('http://13.202.251.155:81/Selva_Express/billing_php/index.php/get_hawb_details?invoice_no='+invoice_no).pipe(retry(2))
  
  }
  sp_update_o_ac_hawb_billing_paid_unpaid_status(data):Observable<any>{
    return this.http.put(Constant.CONSTANT_API2 + 'sp_update_o_ac_hawb_billing_paid_unpaid_status',JSON.stringify(data),this.httpOptions).pipe(retry(2));
  } 
}
