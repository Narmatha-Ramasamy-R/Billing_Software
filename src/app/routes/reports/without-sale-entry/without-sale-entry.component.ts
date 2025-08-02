import { Component, OnInit } from '@angular/core';
import { SaleServiceService } from "../../../services/sale-service.service";
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import {ActivatedRoute,Router} from '@angular/router';
import {ExcelService} from '../../../excel.service';
import { ToastrManager } from 'ng6-toastr-notifications';
import {LOCAL_STORAGE, WebStorageService} from 'angular-webstorage-service';
import { Inject, Injectable } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-without-sale-entry',
  templateUrl: './without-sale-entry.component.html',
  styleUrls: ['./without-sale-entry.component.scss']
})
export class WithoutSaleEntryComponent implements OnInit {
  track_number: any;
  trackData: any;
  podImg: any;
  fpodImg: any;

  constructor(public service:SaleServiceService, private datePipe: DatePipe,
    public toastr: ToastrManager,private excelService:ExcelService,private _sanitizer: DomSanitizer,
    public router: Router,@Inject(LOCAL_STORAGE)private storage: WebStorageService) { 
  this.Date = this.datePipe.transform(this.myDate, 'yyyy-MM-dd');
}
origin:any;
from_date:any;
to_date:any;
datas:any;
originlist:any;
report:any;
myDate = new Date();
Date:any;
login_point_id:any;
userid:any;
comboBox:any;
summaryArray=[]
origin_list()
{
this.service.get_origin().subscribe(params=>{
	console.log(params)
          this.originlist=params.data;
          console.log('origin', this.originlist)
});
}
view_pod(inv)
{
  this.fpodImg=""
  this.service.view_pod(inv).subscribe(res=>{
    this.podImg=res['data']
    // this.fpodImg = 
    if(this.podImg != 0)
    {
      this.fpodImg = this._sanitizer.bypassSecurityTrustResourceUrl('data:image/jpg;base64,'
      + this.podImg);
    }
  })
}
submit()
{
  this.summaryArray=[]
  this.trackData=[]
  var data = this.track_number.split(' ')
  this.service.getMultiTracking(data).subscribe(res=>{
    this.trackData = res['data']
    for (let i = 0; i < this.trackData.length; i++) {
      this.summaryArray.push(this.trackData[i]['summary'])
    }
  })
}
export():void {
     if (this.report == null || this.report == undefined || this.report.length==0)
     {
       this.toastr.errorToastr('No Bill here!')
     }else{
    this.excelService.exportAsExcelFile(this.report, 'Without_sale_entry_report');
}
 }
reset()
{
	this.origin="",
	this.from_date="",
	this.to_date=""
}

get_origin_by_point(){
  this.service.getOrigin_by_login(this.login_point_id).subscribe(data=>{
    console.log("data",data)
    this.origin=data['data'][0]['origin_id'];
    console.log("o_id",this.origin)
  })
}
  ngOnInit() {
  	this.origin_list();
    this.userid= this.storage.get("logdata");
    if (this.userid == null || this.userid == undefined || this.userid == "") {
      this.router.navigate(['login']);
    }
    this.login_point_id=this.userid.point_id;
    if (this.login_point_id == "1") {
      this.comboBox='1';
    }
    else{
      this.comboBox='2';
      this.get_origin_by_point();
    }
  	// this.reset();
    this.to_date=this.Date;
    this.from_date=this.Date;
    this.submit();
  }

}
