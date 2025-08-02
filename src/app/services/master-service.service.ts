import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse  } from '@angular/common/http';
import { Observable , throwError} from 'rxjs';
import { retry , catchError} from 'rxjs/operators';
import { Constant } from '../constants/constant'

@Injectable({
  providedIn: 'root'
})
export class MasterServiceService {

  constructor(private http:HttpClient) { }
  httpOptions={
	headers:new HttpHeaders({'content-type' : 'applicaton/json'})
}
RateBulkUploadTarif(data: FormData) {
	return this.http.post(
	  'http://13.202.251.155:8080/Selva_Express_Origin/balaji/sit/private/v1/report/ExcelBulkDataUpload',
	  data // Send the FormData directly
	);
  }
get_branch():Observable<any>{
	return this.http.get(Constant.CONSTANT_API + "read/point_origin?id=").pipe(retry(2));
}
get_airLines():Observable<any>{
	return this.http.get(Constant.CONSTANT_API + "read/Airlines").pipe(retry(2));
}
get_flightNo():Observable<any>{
	return this.http.get(Constant.CONSTANT_API + "read/FlightDetails").pipe(retry(2));
}
get_customer(id):Observable<any>{
	return this.http.get(Constant.CONSTANT_API + "read/customer_by_origin?origin_id="+id +"&customer_id=-1").pipe(retry(2));
}
get_tariff(id):Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/customer_rate?id=-1&customer_id="+id).pipe(retry(2));
}
get_destination():Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/delivery_locations").pipe(retry(2));
}
get_payment():Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/payment_modes").pipe(retry(2));
}
get_shipment_type():Observable<any>{
	return this.http.get(Constant.CONSTANT_API + "read/shipment_type").pipe(retry(2));
}
get_state():Observable<any>{
	return this.http.get(Constant.CONSTANT_API + "read/state_list").pipe(retry(2));
}
get_service():Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/transit_type").pipe(retry(2));
}
get_rate():Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/unit_measure_types").pipe(retry(2));
}
get_rate_id(id):Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/customer_rate?id="+id+"&customer_id=-1").pipe(retry(2))
}
get_slap_id(id):Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/rate_slap?id=-1&master_id="+id).pipe(retry(2));
}
get_slap_id_get(id):Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/rate_slap?id="+id+"&master_id=-1").pipe(retry(2));
}
insert(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/insert_transaction",JSON.stringify(data),this.httpOptions).pipe(retry(2))
}
update(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"update/transaction",JSON.stringify(data),this.httpOptions).pipe(retry(2));
}
insert_slap(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/insert_transaction_slap",JSON.stringify(data),this.httpOptions).pipe(retry(2))
}
update_slap(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"update/rate_slap",JSON.stringify(data),this.httpOptions).pipe(retry(2));
}
update_rate_bulk(data,cus):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/insert_transaction_bulk?_cId="+cus,JSON.stringify(data),this.httpOptions).pipe(retry(2));
}
delete_slap(id):Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"delete/rate_slap?id="+id).pipe(retry(2))
}
delete_tariff(id):Observable<any>
{
	return this.http.get(Constant.CONSTANT_API +"delete/transaction?id="+id).pipe(retry(2));
}
print(id):Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"download/generate_tariff_list?customer_id="+id).pipe(retry(2));
}
getPortDestination():Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"get_portdestination").pipe(retry(2));
}
getAdd_Charge(id):Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"getAddCharge?charges=" +id).pipe(retry(2));
}
get_flightno_byorigin_destination(ip_shipment_companyId,ip_originPort,ip_destinationPort):Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"get_flightno_byorigin_destination?ip_shipment_companyId="+ip_shipment_companyId+'&ip_originPort='+ip_originPort+'&ip_destinationPort='+ip_destinationPort).pipe(retry(2));
}
update_charge(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API + 'update/extra_charges',JSON.stringify(data),this.httpOptions).pipe(retry(2))
  }
  upload_dly_loc(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API + 'upload_dly_loc',JSON.stringify(data),this.httpOptions).pipe(retry(2))
  }

  GetFacility(){
	return this.http.get('http://13.202.251.155:81/Selva_Express/billing_php/index.php/read/get_m_ds_faclity')
  }
  GetZones(){
	return this.http.get('http://13.202.251.155:81/Selva_Express/billing_php/index.php/read/get_m_ds_zone')

  }
  get_country() {
	return this.http.get(Constant.CONSTANT_API3 + '/master/getCountryName').pipe(retry(2))
  }
  get_states() {
	return this.http.get(Constant.CONSTANT_API3 + '/master/getDeliveryStateName').pipe(retry(2))
  }
  get_des_loc() {
	return this.http.get(Constant.CONSTANT_API3 + '/master/Destini_getDeliveryArea').pipe(retry(2))
  }
insertmap(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/insertmapping",JSON.stringify(data),this.httpOptions).pipe(retry(2))
}
insertzonemapping(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/insertzonemapping",JSON.stringify(data),this.httpOptions).pipe(retry(2))
}
// getlocation():Observable<any>{
// 	return this.http.get(Constant.CONSTANT_API +"getlocation",JSON.stringify(),this.httpOptions).pipe(retry(2))
// }
getallzone():Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/getallzone").pipe(retry(2));
}
getawbtype():Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/getawbtype").pipe(retry(2));
}
getlocation(ip_state_id) {
	return this.http.get(Constant.CONSTANT_API+'read/getlocation?ip_state_id='+ip_state_id ).pipe(retry(2))
  }
  insertfacility(item):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/insertfacility",JSON.stringify(item),this.httpOptions).pipe(retry(2))
}
deletemapping(ip_zone_map_id):Observable<any>
{
	return this.http.get(Constant.CONSTANT_API +"delete/delete_m_ds_zone_mapping?ip_zone_map_id="+ip_zone_map_id).pipe(retry(2));
}
getfacilityy(ip_facility_name):Observable<any>
{
	return this.http.get(Constant.CONSTANT_API +"read/getfacilityy?ip_facility_name="+ip_facility_name).pipe(retry(2));
}
insertfacilitymapping(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/insertfacilitymapping",JSON.stringify(data),this.httpOptions).pipe(retry(2))
}
getfaclityawb():Observable<any>{
	return this.http.get(Constant.CONSTANT_API +"read/getfaclityawb").pipe(retry(2));
}
updatefacilitymapping(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/updatefacilitymapping",JSON.stringify(data),this.httpOptions).pipe(retry(2))
}
get_des_loca(country_id) {
	return this.http.get(Constant.CONSTANT_API3 + '/master/getDeliveryArea_country?country_id='+country_id).pipe(retry(2))
  }
  insertdomesticmapping(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/insertdomesticmapping",JSON.stringify(data),this.httpOptions).pipe(retry(2))
}
insertinternationalmapping(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/insertinternationalmapping",JSON.stringify(data),this.httpOptions).pipe(retry(2))
}
// getzonemapping():Observable<any>{
// 	return this.http.get(Constant.CONSTANT_API +"read/getzonemapping").pipe(retry(2));
// }
getzonemapping(ip_flag):Observable<any>
{
	return this.http.get(Constant.CONSTANT_API +"read/getzonemapping?ip_flag="+ip_flag).pipe(retry(2));
}
update_m_ds_facility(data):Observable<any>{
	return this.http.post(Constant.CONSTANT_API +"create/update_m_ds_facility",JSON.stringify(data),this.httpOptions).pipe(retry(2))
}
}
