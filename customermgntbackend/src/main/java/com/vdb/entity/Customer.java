package com.vdb.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "CUSTOMER")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long custId;

    private String custName;

    private String custAddress;

    private long custContactNumber;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private Date custDOB;

    private String custEmailId;

    private String custPassword;

}
