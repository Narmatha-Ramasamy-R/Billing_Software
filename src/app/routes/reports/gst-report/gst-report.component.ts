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
  selector: 'app-gst-report',
  templateUrl: './gst-report.component.html',
  styleUrls: ['./gst-report.component.scss']
})
export class GstReportComponent implements OnInit {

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


  constructor(public bill: BillService, public toastr: ToastrManager,
    private excelService: ExcelService, public router: Router,public service: GenerateBillServiceService,
    @Inject(LOCAL_STORAGE) private storage: WebStorageService, private datePipe: DatePipe) {
    this.Date = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
  }

  get_Origin() {
    this.bill.getBranch().subscribe(data => {
      this.origin_list = data['data'];
    })
  }
  getOrg() {
    this.service.getOrg().subscribe(branch => {
      this.orgList = branch['data'];
    })
  }
  export(): void {
    if (this.stock_list == null || this.stock_list == undefined || this.stock_list.length == 0) {
      this.toastr.errorToastr('No Bill here!')
    } else {
      this.excelService.exportAsExcelFile(this.stock_list, 'GST Report');
    }
  }

  getcustomer(id) {
    this.bill.getCus(id).subscribe(params => {
      this.customerlist = params['data'];

    })
  }

  searchh() {
    this.bill.getbooking_report_gst(this.datas).subscribe(data => {
      this.stock_list = data['data'];
    })
  }
  resett() {


    this.datas.origin_client_id = "";
    this.datas.from_date = "";
    this.datas.to_date = "";
  }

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
  payment_list() {
    this.service.get_payment().subscribe(params => {
      this.paymentlist = params.data;
      console.log('paymentlist', this.paymentlist)
    });
  }
  edit_date(id) {
    this.inv_no = id
    this.track()
  }

  ngOnInit() {
    this.payment_list()
    this.getOrg()
    // this.getcustomer();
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
      if (this.login_point_id == "1") {
        this.comboBox = '1';
      }
  
      else {
        this.comboBox = '2';
      }
      if (this.userid.user_type == "6") {
        this.comboBox = '1';
      } else {
        this.comboBox = '2';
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
