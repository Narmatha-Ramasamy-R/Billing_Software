import { Component, OnInit } from '@angular/core';
import { MasterServiceService } from '../../services/master-service.service';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';

@Component({
  selector: 'app-zonemaster',
  templateUrl: './zonemaster.component.html',
  styleUrls: ['./zonemaster.component.scss']
})
export class ZonemasterComponent implements OnInit {
  Zone: any;
  tariffForm: FormGroup;
  tarifflist: any[] = [];
  selectedOption: string = 'another'; 
  Facility: any;
  desloc: any;
  isLoading=false;
  constructor(public http:HttpClientModule, public service:MasterServiceService,private fb: FormBuilder,
    public toastr: ToastrManager,
  ) { 
    this.tariffForm = this.fb.group({
      zone: [''],
      facility: ['']
    });
  }

  ngOnInit() {
    // this.tariffForm = this.fb.group({
    //   zone: [''] 
    // });
    this.GetZone();
    this.GetFacility();
  }
  GetZone(){
    this.service.GetZones().subscribe(data=>{
      this.Zone=data['data']
    })
  }
  GetFacility(){
    this.service.GetFacility().subscribe(data=>{
      this.Facility=data['data']
    })
  }
 
  insertmap() {
    this.isLoading=true;
    const data = 
    { ip_zone_name: this.tariffForm.value.zone ,
      ip_facility : this.tariffForm.value.facility 
    };
  

    const isDuplicate = this.tarifflist.some(item => item.ip_zone_name === data.ip_zone_name);
  
    if (isDuplicate) {
    
      this.toastr.errorToastr('This zone name already exists!', 'Error', )
      this.isLoading=false;
    
    } else {
      this.service.insertmap(data).subscribe(response => {
        console.log('Data Inserted', data);
        this.Zone.push(data);
         this.GetZone();
       
        this.toastr.successToastr('inserted successfully!', 'Success',) 
         this.reset();
         this.isLoading=false;
        
      },
      error => {
        this.toastr.errorToastr('Insert failed!', 'Error');
        this.isLoading = false;
      }
        
    );
    
    }
  }
  // insertfacility() {
  //   const item = { ip_facility: this.tariffForm.value.facility };
  

   
  //     this.service.insertfacility(item).subscribe(response => {
  //       console.log('Data Inserted', item);
  //       this.Facility.push(item);
  //        this.GetFacility();
       
  //       this.toastr.successToastr('successfully!', 'Success',) 
   
        
  //     });
  
   
  // }
  reset(){
    this.tariffForm.reset(); 
  }
  
}
