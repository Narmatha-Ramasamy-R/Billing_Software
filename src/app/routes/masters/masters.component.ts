import { Component, OnInit,ViewChild,ElementRef, } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';
import { Router,ActivatedRoute } from '@angular/router';
import { MasterServiceService } from '../../services/master-service.service';
import {LOCAL_STORAGE, WebStorageService} from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
const swal = require('sweetalert');
import {ExcelService} from '../../excel.service';
import * as XLSX from 'ts-xlsx';

@Component({
  selector: 'app-masters',
  templateUrl: './masters.component.html',
  styleUrls: ['./masters.component.scss']
})
export class MastersComponent implements OnInit {
  @ViewChild("inputBox") _el: ElementRef;
  @ViewChild("singleinv") singleinv: any;
	branchlist:any;
	customerlist:any;
  id:any;
	tarifflist:any;
	origin_id_by_customer:any;
	customer_id:any;
	serviceList:any;
	paymentList:any;
	shipmentList:any;
  rateTypeList:any;
  fileURL:any;
  rateListEdit={
    customer_rate_id: "",
    customer_name: "",
    destination_name: "",
    service_type: "",
    shipment_type: "",
    minimum_wgt: 0,
    maximum_wgt: "",
    min_rate_per_shipment: 0,
    transit_days_to_delivery: "",
    fuel_sur_charge: 0,
    flat_rate_per_kg_above_maximum: "",
    rate_calculation_method: "",
    wh_storage_location_name: null,
    transit_type_name: "",
    document_type_name: "",
    payment_mode: "",
    client_name: "",
    client_code: "",
    flight_id:"",
    shipment_company_id:"",
    origin_name:"",
    awb_charge:0,
    other_charge:0,
    other_1:0,
    state:null,
    facility:null,
    zone:null,
    effective_date:null
}
  insertList:any;
  insertSlap={
    customer_rate_master:undefined,
      slap_weight:undefined,
      slap_amount:undefined,
      slap_rate_type_UOM:undefined
  }
  updateList={
    customer_rate_id:undefined,
      customer_name:undefined,
      destination_name:undefined,
      service_type:undefined,
      shipment_type:undefined,
      payment_mode:undefined,
      minimum_wgt:undefined,
      maximum_wgt:undefined,
      min_rate_per_shipment:undefined,
      transit_days_to_delivery:undefined,
      fuel_sur_charge:undefined,
      flat_rate_per_kg_above_maximum:undefined,
      rate_calculation_method:undefined,
      wh_storage_location_name:undefined,
      transit_type_name:undefined,
      document_type_name:undefined,
      client_name:undefined,
      client_code:undefined,
      shipment_company_id:undefined,
      flight_id:undefined,
      origin:undefined,
      awb_charge:undefined,
      other_charge:undefined,
      other1_charge:undefined,
      state:undefined,
      facility:undefined,
      zone:undefined,
      effective_date:''
  }
	rateList={
		customer_name:"",
		wh_storage_location_name:"",
		payment_mode:"",
		transit_type_name:"",
		shipment_type:"",
		minimum_wgt:0,
		min_rate_per_shipment:0,
		transit_days_to_delivery:"",
		fuel_sur_charge:0,
    airlinesName:"",
    flightNo:"",
    origin_port:"",
    dest_port:"",
    origin:"",
    awb_charge:0,
    other_charge:0,
    other1_charge:0,
    state:"",
    facility:"",
    zone:"",
    effective_date:""


	}
  slapListget:any;
  slapList={
    customer_slap_rate_id:undefined,
    customer_rate_master:undefined,
    slap_weight:undefined,
    slap_amount:undefined,
    slap_rate_type_UOM:undefined
  }
  slapUpdate={
    customer_slap_rate_id: undefined,
    customer_rate_master: undefined,
    slap_weight: undefined,
    slap_amount: undefined,
    slap_rate_type_UOM: undefined
  }
	destinationList:any;
  btn:any;
  btn_slp:any;
  btn_slp_add:any;
  btn_add:any;
  master_id:any;
  userid:any;
  airlinesList: any;
  flightList: any;
  PortDestination:any;
  stateList: any;
  file: any;
  arrayBuffer: any;
  hawbArray: any;
  uploadSpinner: boolean;
  filereset: string;
  errorList: any;


  constructor(public http:HttpClientModule, public service:MasterServiceService,
   public toastr: ToastrManager,@Inject(LOCAL_STORAGE)private storage: WebStorageService,
    public popupManager: PopupManager,public router: Router,private excelService:ExcelService,
   ) { }

  branchList(){
  	this.service.get_branch().subscribe(branch=>{
  		this.branchlist=branch['data'];
  	})
  }
  getPortDestination(){
  	this.service.getPortDestination().subscribe(branch=>{
  		this.PortDestination=branch['data'];
  	})
  }
  getAirlines(){
  	this.service.get_airLines().subscribe(branch=>{
  		this.airlinesList=branch['data'];
  	})
  }
  getFlightNo(){
  	this.service.get_flightNo().subscribe(branch=>{
  		this.flightList=branch['data'];
  	})
  }
  customerList(origin_id_by_customer){
  	this.service.get_customer(origin_id_by_customer).subscribe(customer=>{
  		this.customerlist=customer['data'];
  	})
  }
  tariffList(customer_id){
    this.rateList.customer_name=customer_id;
  	this.service.get_tariff(customer_id).subscribe(tariff=>{
  		this.tarifflist=tariff['data'];
      console.log("tariff",this.tarifflist);
      // this.reset();
      this.reset_slap();
      this.slap_edit_master(this.id);
  	})
  }
  destination(){
  	this.service.get_destination().subscribe(des=>{
  		this.destinationList=des['data'];
  	})
  }
  getService(){
  	this.service.get_service().subscribe(service=>{
  		this.serviceList=service['data'];
  	})
  }
  getPayment(){
  	this.service.get_payment().subscribe(payment=>{
  		this.paymentList=payment['data'];
  	})
  }
  getShipment(){
  	this.service.get_shipment_type().subscribe(shipment=>{
  		this.shipmentList=shipment['data'];
  	})
  }
  getState(){
  	this.service.get_state().subscribe(shipment=>{
  		this.stateList=shipment['data'];
  	})
  }
  Facility
  GetFacility(){
    this.service.GetFacility().subscribe(data=>{
      this.Facility=data['data']
    })
  }
  GetZonee() {
    console.log('Facility selected:', this.rateList.facility);
    this.service.getfacilityy(this.rateList.facility).subscribe(data => {
        this.Zone = data['data'];
        console.log('Zone data:', this.Zone);
    });
}
  Zone
  // GetZone(){
  //   this.service.GetZones().subscribe(data=>{
  //     this.Zone=data['data']
  //   })
  // }
  edit(id){
    this.btn='1';
    this.btn_slp_add='2';
  	this.service.get_rate_id(id).subscribe(rate=>{
  		this.rateListEdit=rate['data'][0];
      this.getFlightNo()
      this.insertSlap.customer_rate_master=rate['data'][0]['customer_rate_id'];
      this.rateList.customer_name=this.rateListEdit.customer_name;
      this.rateList.wh_storage_location_name=this.rateListEdit.destination_name;
      this.rateList.payment_mode=this.rateListEdit.payment_mode;
      this.rateList.transit_type_name=this.rateListEdit.service_type;
      this.rateList.airlinesName=this.rateListEdit.shipment_company_id;
      this.rateList.flightNo=this.rateListEdit.flight_id;
      this.rateList.shipment_type=this.rateListEdit.shipment_type;
      this.rateList.minimum_wgt=this.rateListEdit.minimum_wgt;
      this.rateList.min_rate_per_shipment=this.rateListEdit.min_rate_per_shipment;
      this.rateList.transit_days_to_delivery=this.rateListEdit.transit_days_to_delivery;
      this.rateList.fuel_sur_charge=this.rateListEdit.fuel_sur_charge |0;
      this.rateList.awb_charge=this.rateListEdit.awb_charge |0;
      this.rateList.other1_charge=this.rateListEdit.other_1 |0;
      this.rateList.other_charge=this.rateListEdit.other_charge |0;
      this.rateList.origin=this.rateListEdit.origin_name;
      this.rateList.facility=this.rateListEdit.facility;
      this.rateList.zone=this.rateListEdit.zone;
      this.rateList.effective_date=this.rateListEdit.effective_date;
    
    
      this.updateList.effective_date=this.rateListEdit.effective_date;
      this.updateList.facility=this.rateListEdit.facility;
      this.updateList.zone=this.rateListEdit.zone;
     
      this.updateList.customer_rate_id=this.rateListEdit.customer_rate_id;
      this.updateList.maximum_wgt=this.rateListEdit.maximum_wgt;
      this.updateList.flat_rate_per_kg_above_maximum=this.rateListEdit.flat_rate_per_kg_above_maximum;
      this.updateList.rate_calculation_method=this.rateListEdit.rate_calculation_method;
      this.updateList.wh_storage_location_name=this.rateListEdit.wh_storage_location_name;
      this.updateList.document_type_name=this.rateListEdit.document_type_name;
      this.updateList.client_name=this.rateListEdit.client_name;
      this.updateList.client_code=this.rateListEdit.client_code;
      this.updateList.transit_type_name=this.rateListEdit.transit_type_name;
      this.rateList.state=this.rateListEdit.state
  	})
  	
  }
  export():void {
    if (this.tarifflist == null || this.tarifflist == undefined || this.tarifflist.length==0)
    {
      this.toastr.errorToastr('No Bill here!')
    }else
    {
      // for(var i=0;i<this.tarifflist.length;i++)
      // {
      //   this.ex_trList[i]['client_name'] = this.tarifflist[i].client_name
      // }
      this.excelService.exportAsExcelFile(this.tarifflist, 'Rate Tariff List ');
    }
   }
  slap_edit_master(master_id){
    this.service.get_slap_id(master_id).subscribe(slap=>{
      this.slapListget=slap['data'];
      console.log("slapListget ",this.slapListget);
    })
  }
  edit_slap(id){
    this.btn_slp='1';
    this.btn_slp_add='1';
    this.service.get_slap_id_get(id).subscribe(slap_get=>{
      this.slapList=slap_get['data'][0];
      console.log("slap Edit slapList",this.slapList)
    })
  }
  getRate(){
    this.service.get_rate().subscribe(rate=>{
      this.rateTypeList=rate['data'];
    })
  }
  insert(){
    this.insertList={
      customer_name:this.rateList.customer_name,
      destination_name:this.rateList.wh_storage_location_name,
      service_type:this.rateList.transit_type_name,
      shipment_type:this.rateList.shipment_type,
      payment_mode:this.rateList.payment_mode,
      minimum_wgt:this.rateList.minimum_wgt,
      min_rate_per_shipment:this.rateList.min_rate_per_shipment,
      transit_days_to_delivery:this.rateList.transit_days_to_delivery,
      fuel_sur_charge:this.rateList.fuel_sur_charge |0,
      airlinesName:this.rateList.airlinesName,
      flightNo:this.rateList.flightNo,
      origin:this.rateList.origin,
      awb_charge:this.rateList.awb_charge, 
      other_charge:this.rateList.other_charge,
      other1_charge:this.rateList.other1_charge,
      state:this.rateList.state,
      facility:this.rateList.facility,
      zone:this.rateList.zone,
      effective_date:this.rateList.effective_date
  }
  if(this.rateList.transit_type_name != '1')
  {
    this.insertList.airlinesName=null
    this.insertList.flightNo=null
  }
    this.service.insert(this.insertList).subscribe(ins_res=>{
      if (ins_res['CODE'] == '200') {
        this.tariffList(this.customer_id);
        this.toastr.successToastr('insert success','success');
        this.rateListEdit.customer_rate_id=ins_res['LASTINSERTID'];
        this.slap_edit_master(this.rateListEdit.customer_rate_id);
        this.btn_slp_add='2';
        this.reset()

      }
      else{
        this.toastr.errorToastr('Failed','error');
      }
    })
  }
  update(){

      this.updateList.customer_rate_id=this.rateListEdit.customer_rate_id;
      this.updateList.customer_name=this.rateList.customer_name;
      this.updateList.destination_name=this.rateList.wh_storage_location_name;
      this.updateList.service_type=this.rateList.transit_type_name;
      this.updateList.shipment_type=this.rateList.shipment_type;
      this.updateList.payment_mode=this.rateList.payment_mode;
      this.updateList.minimum_wgt=this.rateList.minimum_wgt;
      this.updateList.maximum_wgt=this.rateListEdit.maximum_wgt;
      this.updateList.min_rate_per_shipment=this.rateList.min_rate_per_shipment;
      this.updateList.transit_days_to_delivery=this.rateList.transit_days_to_delivery;
      this.updateList.fuel_sur_charge=this.rateList.fuel_sur_charge |0;
      this.updateList.flat_rate_per_kg_above_maximum=this.rateListEdit.flat_rate_per_kg_above_maximum;
      this.updateList.rate_calculation_method=this.rateListEdit.rate_calculation_method;
      this.updateList.wh_storage_location_name=this.rateListEdit.wh_storage_location_name;
      this.updateList.transit_type_name=this.rateListEdit.transit_type_name;
      this.updateList.document_type_name=this.rateListEdit.document_type_name;
      this.updateList.client_name=this.rateListEdit.client_name;
      this.updateList.client_code=this.rateListEdit.client_code;
      this.updateList.shipment_company_id=this.rateList.airlinesName;
      this.updateList.flight_id=this.rateList.flightNo;
      this.updateList.origin=this.rateList.origin;
      this.updateList.awb_charge=this.rateList.awb_charge;
      this.updateList.other1_charge=this.rateList.other1_charge;
      this.updateList.other_charge=this.rateList.other_charge;
      this.updateList.state=this.rateList.state
      this.updateList.facility=this.rateList.facility
      this.updateList.zone=this.rateList.zone
    this.service.update(this.updateList).subscribe(res_update=>{
      if (res_update['CODE']=='200') {
        this.toastr.successToastr('update sucess', 'success');
        this.tariffList(this.customer_id);
        this.reset()
      }
      else{
        this.toastr.errorToastr('Failed','error')
      }
    })
    this.btn='2';
  }
  insert_slap(){
    console.log(" insert this.rateListEdit ",this.rateListEdit);
    this.insertSlap.customer_rate_master=this.rateListEdit.customer_rate_id;
    this.insertSlap.slap_weight=this.slapList.slap_weight;
    this.insertSlap.slap_amount=this.slapList.slap_amount;
    this.insertSlap.slap_rate_type_UOM=this.slapList.slap_rate_type_UOM;
    console.log("salp",this.insertSlap);
    this.service.insert_slap(this.insertSlap).subscribe(res_slap=>{
      if (res_slap['CODE']=='200') {
        this.toastr.successToastr('Insert success','SUCCESS');
        this.slap_edit_master(this.rateListEdit.customer_rate_id);
        this.reset_slap();
      }
      else{
        this.toastr.errorToastr('Failed','error')
      }
    })
    this._el.nativeElement.focus();
  }
  update_slap(){
    this.slapUpdate.customer_slap_rate_id=this.slapList.customer_slap_rate_id;
    this.slapUpdate.customer_rate_master=this.slapList.customer_rate_master;
    this.slapUpdate.slap_weight=this.slapList.slap_weight;
    this.slapUpdate.slap_amount=this.slapList.slap_amount;
    this.slapUpdate.slap_rate_type_UOM=this.slapList.slap_rate_type_UOM;
    this.service.update_slap(this.slapUpdate).subscribe(res_update=>{
      console.log("update_slap",this.slapUpdate);
      if (res_update['CODE'] =='200') {
        this.toastr.successToastr('update Success','SUCCESS');
        this.edit(this.rateListEdit.customer_rate_id);
        this.slap_edit_master(this.rateListEdit.customer_rate_id);
        this.reset_slap();
      }
      else{
        this.toastr.errorToastr('Failed','error')
      }
    })
    this.btn_slp='2';
    this.btn_slp_add='1';
    this._el.nativeElement.focus();
  }
  deleteTariff(id){
    this.popupManager.open('Delete', 'Do you really want to this item?', 
      {
            width: '300px',
            closeOnOverlay: false,
            animate: 'scale',
            actionButtons: 
            [
              {
                text: 'Yes',
                buttonClasses: 'btn-ok',
                onAction: () =>
                {
                this.service.delete_tariff(id).subscribe(res_del=>{
                  if (res_del[0]['CODE']=='200') {
                    this.tariffList(this.customer_id);
                    this.toastr.successToastr('Delete Success','Deleted');
                  }
                })
                return true;
                }
              },
              {
                text: 'No',
                buttonClasses: 'btn-cancel',
                onAction: () => {
                  return false;
                }
              }
            ],
          
          });
  }
  print(){
    this.service.print(this.customer_id).subscribe(res_url=>{
      this.fileURL = res_url['file_url'];
      window.open(this.fileURL, '_blank');
    })
  } 
  reset(){
    // this.rateList.customer_name="";
    this.rateList.payment_mode="";
    this.rateList.wh_storage_location_name="";
    this.rateList.transit_type_name="";
    this.rateList.shipment_type="";
    this.rateList.minimum_wgt=0;
    this.rateList.min_rate_per_shipment=0;
    this.rateList.transit_days_to_delivery="";
    this.rateList.fuel_sur_charge=0;
    // this.origin_id_by_customer="";
    // this.customer_id="";
    this.rateList.state=""
    this.rateList.facility=""
    this.rateList.zone=""
    this.rateList.effective_date=new Date().toISOString().split('T')[0]
  }
  reset_slap(){
    this.slapList.slap_weight=undefined,
    this.slapList.slap_amount=undefined,
    this.slapList.slap_rate_type_UOM=undefined
  }
  delete_slap(id){
    this.popupManager.open('Delete', 'Do you really want to this item?', 
      {
            width: '300px',
            closeOnOverlay: false,
            animate: 'scale',
            actionButtons: 
            [
              {
                text: 'Yes',
                buttonClasses: 'btn-ok',
                onAction: () =>
                {
                this.service.delete_slap(id).subscribe(res_del=>{
                  if (res_del[0]['CODE']=='200') {
                    this.toastr.successToastr('Delete Success','Success');
                    this.slap_edit_master(this.rateListEdit.customer_rate_id);
                  }
                })
                return true;
                }
              },
              {
                text: 'No',
                buttonClasses: 'btn-cancel',
                onAction: () => {
                  return false;
                }
              }
            ],
          
          });
  }
  delete_slp(id) {
        swal({
            title: 'Are you sure?',
            icon: 'warning',
            buttons: {
                cancel: true,
                confirm: {
                    text: 'Yes, Deleted!',
                    value: true,
                    visible: true,
                    className: "bg-danger",
                    closeModal: true
                }
            }
        }).then((isConfirm) => {
            if (isConfirm) {
              this.service.delete_slap(id).subscribe(res_del=>{
                  if (res_del[0]['CODE']=='200') {
                    this.toastr.successToastr('Delete Success','Success');
                    this.edit(this.rateListEdit.customer_rate_id);
                  }
                })
            }
        });
    }

    deleteTarif(id) {
        swal({
            title: 'Are you sure?',
            icon: 'warning',
            buttons: {
                cancel: true,
                confirm: {
                    text: 'Yes, Deleted!',
                    value: true,
                    visible: true,
                    className: "bg-danger",
                    closeModal: true
                }
            }
        }).then((isConfirm) => {
            if (isConfirm) {
              this.service.delete_tariff(id).subscribe(res_del=>{
                  if (res_del[0]['CODE']=='200') {
                    this.tariffList(this.customer_id);
                    this.toastr.successToastr('Delete Success','Deleted');
                  }
                })
            }
        });
    }

    flightnochange(origin_port,dest_port,airlinesName){
        this.service.get_flightno_byorigin_destination(origin_port,dest_port,airlinesName).subscribe(customer=>{
          this.flightList=customer['data'];
        })
      }
  ngOnInit() {
    this.rateList.effective_date=new Date().toISOString().split('T')[0]

    this.userid= this.storage.get("logdata");
    if (this.userid == null || this.userid == undefined || this.userid == "") {
      this.router.navigate(['login']);
    }
   
  	this.branchList();
  	this.destination();
  	this.getPayment();
  	this.getService();
  	this.getShipment();
    this.getRate();
    this.getAirlines()
    this.getFlightNo()  
    this.getPortDestination()
    this.getState()
    this.GetFacility()
   // this.GetZone()
   
  }
//   incomingfile(event)
//   {
//    this.file= event.target.files[0];
//    if(this.file){
//    this.Upload();
//    }
//   }
 
//   Upload() {
//       let fileReader = new FileReader();
//         fileReader.onload = (e) => {
//             this.arrayBuffer = fileReader.result;
//             var data = new Uint8Array(this.arrayBuffer);
//             var arr = new Array();
//             for(var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
//             var bstr = arr.join("");
//             var workbook = XLSX.read(bstr, {type:"binary"});
//             var first_sheet_name = workbook.SheetNames[0];
//             var worksheet = workbook.Sheets[first_sheet_name];
//             this.hawbArray=XLSX.utils.sheet_to_json(worksheet,{raw:true});
//             this.insertBulk(this.hawbArray)
//         }
//         fileReader.readAsArrayBuffer(this.file);
        
//  }
 insertBulk(item)
 {
  this.service.upload_dly_loc(item).subscribe(data=>{})
 }

 download_temp1()
 {
  window.open('http://45.118.160.218/sky_dart/sky_billing_php/assets/bluewings_rate_template.xlsx')
 }
 download_temp()
 {
  window.open('assets/SELVA_EXPRESS_BULK_UPLOAD.xlsx')
 }


 incomingfile(event) {
  this.uploadSpinner = true
  this.file = event.target.files[0];
  if (this.file) {
    this.Upload();
  }
}
Upload() {
  let fileReader = new FileReader();
  fileReader.onload = (e) => {
    this.arrayBuffer = fileReader.result;
    var data = new Uint8Array(this.arrayBuffer);
    var arr = new Array();
    for (var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
    var bstr = arr.join("");
    var workbook = XLSX.read(bstr, { type: "binary" });
    var first_sheet_name = workbook.SheetNames[0];
    var worksheet = workbook.Sheets[first_sheet_name];
    this.hawbArray = XLSX.utils.sheet_to_json(worksheet, { raw: true });
    // for (let i = 0; i < this.hawbArray.length; i++) {
    //   this.hawbArray[i]['customer_name'] = this.customer_id
    //   this.hawbArray[i]['service'] = this.rateList.transit_type_name
    //   this.hawbArray[i]['payment'] = this.rateList.payment_mode
    //   this.hawbArray[i]['facility'] = this.rateList.facility
    //   this.hawbArray[i]['shipment_type'] = this.rateList.shipment_type
    //   this.hawbArray[i]['origin_branch'] = this.rateList.origin_branch
    //   this.hawbArray[i]['origin_country'] = this.rateList.origin_country
    // }
    this.upload_rate_bulk(this.hawbArray)
    // console.log(this.hawbArray)

  }
  fileReader.readAsArrayBuffer(this.file);

}

refreshExcel() {
  this.filereset = ""
}

upload_rate_bulk(hawbArr)
{
  this.service.update_rate_bulk(hawbArr,this.customer_id).subscribe(res_update=>{
    if (res_update['code'] =='200') {
      this.errorList = res_update['data']
      this.toastr.successToastr('update Success','SUCCESS');
      this.filereset = ""
      this.tariffList(this.customer_id)
      this.uploadSpinner = false
    }
    else{
      this.toastr.errorToastr('Failed','error')
      this.filereset = ""
      this.uploadSpinner = false
    }
  })
}
BulkUploadPopup(){
  if(!this.customer_id){
    this.toastr.warningToastr("Select Client Name");
    return;
  }
  if(!this.rateList.facility){
    this.toastr.warningToastr("Select Facility Name");
    return;
  }
  if(!this.rateList.payment_mode){
    this.toastr.warningToastr("Select Payment Mode");
    return;
  }
  if(!this.rateList.transit_type_name){
    this.toastr.warningToastr("Select Service type");
    return;
  }

  if(!this.rateList.shipment_type){
    this.toastr.warningToastr("Select Shipment Type");
    return;
  }
 this.singleinv.show()

}

ExcelUpload(event: any) {
  if (!this.customer_id) {
    this.toastr.warningToastr("Customer name is required.");
    return;
  }
  if (!this.rateList.transit_type_name) {
    this.toastr.warningToastr("Service type is required.");
    return;
  }
  if (!this.rateList.shipment_type) {
    this.toastr.warningToastr("Shipment type is required.");
    return;
  }
  if (!this.rateList.facility) {
    this.toastr.warningToastr("Facility is required.");
    return;
  }
  if (!this.rateList.effective_date) {
    this.toastr.warningToastr("Effective date is required.");
    return;
  }

  this.uploadSpinner = true;

  // Create a FormData object to hold the data
  const formData = new FormData();
  
  // Append the file
  formData.append('file', event.target.files[0]);

  // Append other data fields
  formData.append('customer_name', this.customer_id);
  formData.append('service_type', this.rateList.transit_type_name);
  formData.append('shipment_type', this.rateList.shipment_type);
  formData.append('payment_mode', 'CREDIT'); // Hardcoded as 'CREDIT'
  formData.append('facility', this.rateList.facility);
  formData.append('effective_date', this.rateList.effective_date);

  // Call the API using the FormData
  this.service.RateBulkUploadTarif(formData).subscribe(
    (resData) => {
      if (resData['messageCode'] === "0000") {
        this.toastr.successToastr('Insertion Success');
        this.uploadSpinner = false;
        this.refreshExcel(); // Refresh the Excel data after upload
        this.tariffList(this.customer_id); // Refresh tariff list based on customer ID
      } else {
        this.uploadSpinner = false;
        this.toastr.errorToastr('Insertion Failed', resData['message'][0]);
      }
    },
    (error) => {
      this.uploadSpinner = false;
      this.toastr.errorToastr('Failed! Please check the file and try again.');
    }
  );
}

}
