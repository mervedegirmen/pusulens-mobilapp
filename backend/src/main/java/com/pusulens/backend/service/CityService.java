package com.pusulens.backend.service;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class CityService {

    public List<String> getCities(){
        return List.of("İstanbul");

    }
}
