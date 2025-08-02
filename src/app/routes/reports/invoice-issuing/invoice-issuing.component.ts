import { BillService } from '../../../services/bill.service';
import { Component, OnInit } from '@angular/core';
import { ExcelService } from '../../../excel.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import { LOCAL_STORAGE, WebStorageService } from 'angular-webstorage-service';
import { Router, ActivatedRoute } from '@angular/router';
import { Inject, Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';
import {GenerateBillServiceService} from '../../../services/generate-bill-service.service'
@Component({
  selector: 'app-invoice-issuing',
  templateUrl: './invoice-issuing.component.html',
  styleUrls: ['./invoice-issuing.component.scss']
})
export class InvoiceIssuingComponent implements OnInit {
  get_issue = {
    point_id: "",
    starting_number: "",
    ending_number: ""
  }
  datas = {
    origin_id: undefined,
    origin_client_id: undefined,
    to_date: undefined,
    from_date: undefined
  }

  edit_data = {
    id: undefined,
    billing_date: undefined
  }
  issue_list: any;
  origin_list: any;
  length: any;
  tot_stock: any;
  login_point_id: any;
  userid: any;
  log_name: any;
  comboBox: any;
  stock_list: any;
  issue_list_export: any;
  diff_num: any;
  start_num: any;
  end_num: any;
  no_of_leaf: any;
  unissued: any;
  btn: any;
  data1: any;
  customerlist: any;
  customer: any;
  //tracking
  title = 'newpro';
  Tracking: any;
  regionOffList: any;
  track_number: any;
  status: any;
  trackList: any;
  Track: any;
  inv_no: any;
  myDate = new Date();
  Date: any;
  r_logo
  r_address
  orgList: any;
  paymentlist: any;
  valFnn: any;
  org_idd: any;
  valFnnn: any;
  orgin_clientid: any;


  constructor(public bill: BillService, public service: GenerateBillServiceService,public toastr: ToastrManager,
    private excelService: ExcelService, public router: Router,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, private datePipe: DatePipe) {
    this.Date = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
  }

  get_Origin() {
    this.bill.getBranch().subscribe(data => {
      this.origin_list = data['data'];
      // console.log("origin_list",this.origin_list)
    })
  }

  export(): void {
    if (this.stock_list == null || this.stock_list == undefined || this.stock_list.length == 0) {
      this.toastr.errorToastr('No Bill here!')
    } else {
      this.excelService.exportAsExcelFile(this.stock_list, 'stock_list');
    }
  }
  change_branch(value){
    console.log('value',value)
    
  this.valFnn = this.origin_list.filter(d=>d.origin_name == value)
 this.org_idd =  this.valFnn[0].origin_id;
  console.log('this.valFnn',  this.valFnn[0].origin_id )
  }
  change_client(valuee){
    console.log('value',valuee)
    this.valFnnn = this.customerlist.filter(e=>e.client_name == valuee)
    this.orgin_clientid = this.valFnnn[0].origin_client_id;
    console.log('org_id',this.valFnnn[0].origin_client_id)
    // this.org_cus =  this.valFnn[0].origin_id;
  }
  getcus(origin_client_id) {
    origin_client_id = this.org_idd
    this.bill.getCus(origin_client_id).subscribe(params => {
      this.data1 = params['data'];
    })
  }
  
  customer_list_by_org(org,br){
    br = this.org_idd;
    if(org && br)
    {
    this.service.customer_list_by_org(org,br).subscribe(params => {
      this.customerlist = params['data'];
    })
  }
  }

  // getcustomer(id) {
  //   this.bill.getCus(id).subscribe(params => {
  //     this.customerlist = params['data'];

  //   })
  // }
  payment_list() {
    this.service.get_payment().subscribe(params => {
      this.paymentlist = params.data;
      console.log('paymentlist', this.paymentlist)
    });
  }
  getOrg() {
    this.service.getOrg().subscribe(branch => {
      this.orgList = branch['data'];
    })
  }
  get_stock(list_id) {
    this.bill.get_stock_report(list_id.c_note_issue_id).subscribe(data => {
      this.stock_list = data['data'];
      console.log("list", this.stock_list);
    })
  }
  searchh() {
    this.datas.origin_id =  this.org_idd;
    this.datas.origin_client_id =  this.orgin_clientid
    this.bill.getbooking_report(this.datas).subscribe(data => {
      this.stock_list = data['data'];
      console.log("list", this.datas);
    })
  }
  resett() {


    this.datas.origin_client_id = "";
    this.datas.from_date = "";
    this.datas.to_date = "";
    // this.tot_stock=0;
  }

  //   get_origin_by_point(){
  //   this.bill.getOrigin_by_login(this.login_point_id).subscribe(data=>{
  //     console.log("data",data)
  //     this.get_issue.point_id=data['data'][0]['point_id'];
  //     console.log("o_id",this.get_issue.point_id)
  //   })
  // }
  track() {
    this.Tracking = null;
    this.regionOffList = null;
    this.Track = null;
    this.trackList = null;
    this.bill.gettrack_142(this.inv_no).subscribe(res => {
      this.regionOffList = res['data'];

      this.bill.gettrack_117(this.inv_no).subscribe(res => {
        this.trackList = res['data']
      })
    })
  }

  edit_date(id) {
    this.inv_no = id
    this.track()
  }

  get_origin_by_point() {
    this.bill.getOrigin_by_login(this.login_point_id).subscribe(data => {
      this.datas.origin_id = data['data'][0]['origin_id'];

    })
  }

  ngOnInit() {
    this.getOrg();
    this.payment_list();
    this.get_Origin();
    this.userid = JSON.parse(sessionStorage.getItem("logdata"))
    if (this.userid) { 
      if (this.userid == null || this.userid == undefined || this.userid == "") {
        this.router.navigate(['login']);
      }
      this.log_name = this.userid.user_name;
      if (this.log_name == "admin") {
        this.btn = '1';
      }
      else {
        this.btn = '2';
      }
      this.login_point_id = this.userid.point_id;
      // if (this.userid.user_type == "1") {
      //   this.comboBox = '2';
      // }
      // else {
      //   this.comboBox = '1';
      // }
      if (this.userid.user_type == "6") {
        this.comboBox = '1';
      } else {
        this.comboBox = '2';
      }
      if (this.userid.user_type == "3" || this.userid.user_type == "1") {
        this.comboBox = '2';
        this.get_origin_by_point();
      } else {
        this.comboBox = '1';
      }
    }
    else {
      this.router.navigate(['login']);
    }

    this.datas.origin_client_id = this.userid.origin_client_id
    this.datas.from_date = this.Date
    this.datas.to_date = this.Date

  }

}
