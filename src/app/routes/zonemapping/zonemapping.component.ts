import { Component, OnInit } from '@angular/core';
import { MasterServiceService } from '../../services/master-service.service';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup ,Validators} from '@angular/forms';
import { ToastrManager } from 'ng6-toastr-notifications';
import { PopupManager } from 'ng6-popup-boxes';

import { Router } from "@angular/router";
@Component({
  selector: 'app-zonemapping',
  templateUrl: './zonemapping.component.html',
  styleUrls: ['./zonemapping.component.scss']
})
export class ZonemappingComponent implements OnInit {
  country: Object;
  state: Object;
  desloc: any;
  Facility: any;
  Zone: any;
  mapp: any;
  billForm:FormGroup;
  dataaaa: any;
  Zonedata: any;
  awbdata: any;
  del_service_type_id: any;
  selectedOption: string = 'another'; 
  isChecked:any;
  Country_list: any;
  rowCountry_list: any;
  state_list: any;
  rowState_list: any;
  selected: any[] = [];
  selectedd: any[] = [];
  selected2: any;
  Zonedataaa: any;
  rowFilter: any;
  rowFilterR: any;
  saveLoad:any;
  btn: string;
  constructor(public http:HttpClientModule, public service:MasterServiceService,private fb: FormBuilder,
    public toastr: ToastrManager,public popupManager: PopupManager,private router: Router) { }

  ngOnInit() {
    this.billForm = this.fb.group({
      countryId: [''],
      delivery_location_name: [''] ,
      deliveryStateId: [''] ,
      facility:[null, Validators.required],
      zone:[null, Validators.required], 
      awb:[''],
      zone_map_id:[],
      countryName:[''],
      locationId:[''],
      zone_name:['']
      
      //delivery_location_id=[''],


    });
    this.btn='1';
    this.getCountry();
    this.getState();
    this.getawbtype();
    this.GetFacility();
    this.GetZonee();
    this.getzonemapping();
    this.getzonemappinggg();
  }
  // get_country(){
  //   this.service.get_country().subscribe(data => {
  //     this.country = data
  //     console.log('c',this.country)
     
  // })
  // }
  // get_state(){
  //   this.service.get_states().subscribe(data => {
  //     this.state = data
  //     console.log('c',this.state)
     
  // })
  // }
  getCountry(){
    this.service.get_country().subscribe(list=>{
      this.Country_list=list;
      this.rowCountry_list= this.Country_list;
    })
  }
  getState(){
    this.service.get_des_loca(1).subscribe(list=>{
      this.state_list=list;
      this.rowState_list= this.state_list;
    })
  }
  
  getlocation() {
      // this.bill = this.user_details[0].pointId
      this.service.getlocation(this.billForm.value.deliveryStateId).subscribe(data => {
        
        this.desloc = data['data'];
        console.log('this.get_alpha',this.desloc)
  
      })
    }
  GetFacility(){
    this.service.GetFacility().subscribe(data=>{
      this.Facility=data['data']
      
    })
  }
  GetZonee() {
    //console.log('Facility selected:', this.rateList.facility);
    this.service.getfacilityy(this.billForm.value.facility).subscribe(data => {
        this.Zone = data['data'];
        console.log('Zone data:', this.Zone);
     
    });
}
  // GetZone(){
  //   this.service.GetZones().subscribe(data=>{
  //     this.Zone=data['data']
  //   })
  // }
  getzonemapping(){
    this.service.getzonemapping(1).subscribe(data=>{
      this.Zonedata=data['data'];
      this.rowFilter =this.Zonedata;
        //this.deletedata(this.Zonedata.zone_map_id);
    })

  }
  getzonemappinggg(){
    this.service.getzonemapping(2).subscribe(data=>{
      this.Zonedataaa=data['data'];
      this.rowFilterR =this.Zonedataaa;
        //this.deletedata(this.Zonedata.zone_map_id);
    })

  }
  getawbtype(){
    this.service.getawbtype().subscribe(data=>{
      this.awbdata=data['data'];
    })

  }

 
  insertdomesticmapping() {
    this.saveLoad=true;
    const data = { 
      ip_zone_name : this.billForm.value.zone,
      ip_dly_loc_id : this.billForm.value.locationId,
      ip_facility : this.billForm.value.facility,
     
     };
    
     this.service.insertdomesticmapping(data).subscribe(response => {
        console.log('Data Inserted', data);
        this.toastr.successToastr('successfully!', 'Success',) 
        this.Zonedata.push(data);
       this.getzonemapping();
        this.reset();
         //this.GetZone();
         this.saveLoad=false;
      
   
        
      },
      (error) => {
        console.error('Insert failed', error);
        this.toastr.errorToastr('Insertion failed. Please fill all data!', 'Error');
      }
    );

      //    this.toastr.errorToastr('Please fill all datas!', 'Error',) 
  }

  insertinternationalmapping() {
    const data = { 
      ip_zone_name: this.billForm.value.zone,
      ip_zone_country: this.billForm.value.countryId,
      ip_facility: this.billForm.value.facility,
    };
  
    this.service.insertinternationalmapping(data).subscribe(
      (response) => {
        console.log('Data Inserted', data);
        this.toastr.successToastr('Inserted successfully!', 'Success');
        this.Zonedata.push(data);
        this.getzonemappinggg();
        this.reset();
      },
      (error) => {
        console.error('Insert failed', error);
        this.toastr.errorToastr('Insertion failed. Please fill all data!', 'Error');
      }
    );
  }
  
  populateForm(view){
    this.service.getzonemapping(1).subscribe(data=>{
    console.log(view,'edit')
    console.log('dddddd',view.Location)
    this.billForm.controls['facility'].setValue(view.facility);
    this.GetZonee()
    this.billForm.controls['zone'].setValue(view.zone_name);
    this.billForm.controls['zone_map_id'].setValue(view.zone_map_id);
    
    //this.del = getalphabet.awb_id
    })
    
   
  }
  populateFormm(view){
    this.service.getzonemapping(2).subscribe(data=>{
    console.log(view,'edit')  
    console.log('dddddd',view.Location)
    this.billForm.controls['facility'].setValue(view.facility);
    this.GetZonee()
    this.billForm.controls['zone'].setValue(view.zone_name);
    this.billForm.controls['zone_map_id'].setValue(view.zone_map_id);
    //this.del = getalphabet.awb_id
    })

   
  }
  deletemapping(){
    const ip_zone_map_id = this.billForm.value.zone_map_id;


  console.log("Deleting zone_map_id:", ip_zone_map_id);
    console.log(ip_zone_map_id)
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
                this.service.deletemapping(ip_zone_map_id).subscribe(res_del=>{
                 

                 this.getzonemappinggg()
                 this.getzonemapping()
                    this.toastr.successToastr('Delete Success','Deleted');
                   this.reset();
                    
                  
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

  checkall(isChecked: boolean) {
    this.selected = [];
  
    for (let i = 0; i < this.rowCountry_list.length; i++) {
      this.rowCountry_list[i].isChecked = isChecked;
      if (isChecked) {
        this.selected.push(this.rowCountry_list[i].countryId);
      }
      
    }
  

    if (this.selected.length > 1) {
      console.log('All selected:', this.selected);
     
    }
  
    this.billForm.value.countryId = this.selected;
  }
  checkalldata(isChecked: boolean) {
    this.selectedd = [];
  
    for (let i = 0; i < this.rowState_list.length; i++) {
      this.rowState_list[i].isChecked = isChecked;
      if (isChecked) {
        this.selectedd.push(this.rowState_list[i].locationId);
      }
      
    }
  

    if (this.selectedd.length > 1) {
      console.log('All selected:', this.selectedd);

    }
  
    this.billForm.value.locationId = this.selected;
  }
  
 
  selectedCountryId: string = ''; 
  selectedlocationId: string = ''; 


  multiple(event: boolean, countryId: any) {
    if (event) {
      // Add only if not already present
      if (!this.selected.includes(countryId)) {
        this.selected.push(countryId);
      }
    } else {
      
      const index = this.selected.indexOf(countryId);
      if (index !== -1) {
        this.selected.splice(index, 1);
      }
    }

    if (this.selected.length > 1) {
      console.log('Multiple countries selected:', this.selected);
     
    }
  
    this.billForm.value.countryId = this.selected;
  }
  
  
 
  multiple_state(event: boolean, locationId: any) {
    if (event) {
   
      if (!this.selectedd.includes(locationId)) {
        this.selectedd.push(locationId);
      }
    } else {
      
      const index = this.selectedd.indexOf(locationId);
      if (index !== -1) {
        this.selected.splice(index, 1);
      }
    }

    if (this.selectedd.length > 1) {
      console.log('Multiple countries selected:', this.selectedd);
     
    }
  
    this.billForm.value.locationId = this.selectedd;
  }
  
  countrynamesearch(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.Country_list.filter(function (data) {
      return data.countryName.toLowerCase().indexOf(val) !== -1 || !val;
    });
    this.rowCountry_list = temp;
  }
  statenamesearch(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.state_list.filter(function (data) {
      return data.locationName.toLowerCase().indexOf(val) !== -1 || !val;
    });
    this.rowState_list = temp;
  }
  chargeNameFilter(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.Zonedata.filter(function (data) {
      return data.facility.toLowerCase().indexOf(val) !== -1 || !val;
    });
    this.rowFilter = temp;
  }
  chargeNameFilterR(event) {
    const val = event.target.value.toLowerCase();
    const temp = this.Zonedataaa.filter(function (data) {
      return data.facility.toLowerCase().indexOf(val) !== -1 || !val;
    });
    this.rowFilterR = temp;
  }
  reset(){
    this.router.navigate(['/']).then(() => { this.router.navigate(['/zonemapping']); })
  }
}
